/**
 * ManifestDigital enquiry handler.
 * Setup: open your Google Sheet "ManifestDigital Enquiries" > Extensions > Apps Script > paste this > Save.
 * Deploy > New deployment > Web app > Execute as: Me | Who has access: Anyone > Deploy > copy the /exec URL into js/config.js.
 * First run: select doPost's helper "authorize" and run it once to grant Sheets + Gmail permission.
 */
var OWNER_EMAIL = "manifestdigital25@gmail.com";
var HEADERS = ["Date (IST)","Name","Email","Phone","Company","Service","Budget","Message","Enquiry consent","Marketing consent","Consent version"];

function authorize(){ SpreadsheetApp.getActiveSpreadsheet(); MailApp.getRemainingDailyQuota(); }

function clean(v, max){
  // Formula injection is prevented by writing the row as plain TEXT (see doPost), so values are stored exactly as typed.
  return String(v == null ? "" : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}
function out(obj){ return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

function doPost(e){
  var lock = LockService.getScriptLock();
  try{
    lock.waitLock(10000);
    var d = JSON.parse(e.postData.contents);
    if (d.hp) return out({ok:true});                                   // honeypot: pretend success
    var name = clean(d.name,100), email = clean(d.email,254), msg = clean(d.message,3000), service = clean(d.service,80);
    if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || msg.length < 10 || !service || d.consent !== true)
      return out({ok:false, error:"invalid"});
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.getRange(1,1,1,HEADERS.length).setFontWeight("bold"); sh.setFrozenRows(1); }
    // duplicate check: same email + message in the last 100 rows
    var n = Math.min(sh.getLastRow()-1, 100);
    if (n > 0){ var rows = sh.getRange(sh.getLastRow()-n+1,1,n,8).getValues();
      for (var i=0;i<rows.length;i++) if (String(rows[i][2]).toLowerCase()===email.toLowerCase() && String(rows[i][7])===msg) return out({ok:true, duplicate:true}); }
    var when = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd-MMM-yyyy HH:mm:ss");
    var vals = [[when, name, email, clean(d.phone,30), clean(d.company,120), service, clean(d.budget,40), msg, "Yes", d.marketing===true?"Yes":"No", d.consentVersion||1]];
    var rg = sh.getRange(sh.getLastRow()+1, 1, 1, vals[0].length);
    rg.setNumberFormat("@");            // plain text: "+91..." phones and "=..." text can never be parsed as formulas
    rg.setValues(vals);
    var mailOk = true;
    try {
    MailApp.sendEmail({
      to: OWNER_EMAIL, replyTo: email,
      subject: "New enquiry: " + service + " - " + name,
      body: "New website enquiry\n\nDate: "+when+"\nName: "+name+"\nEmail: "+email+"\nPhone: "+clean(d.phone,30)+"\nCompany: "+clean(d.company,120)+
            "\nService: "+service+"\nBudget: "+clean(d.budget,40)+"\nMarketing consent: "+(d.marketing===true?"Yes":"No")+"\n\nMessage:\n"+msg+"\n\n(Stored in your Google Sheet.)"
    });
    } catch (mailErr) { mailOk = false; Logger.log("Notification email failed: " + mailErr); }   // enquiry is already saved in the Sheet, so do not tell the visitor it failed
    return out({ok:true, mail:mailOk});
  }catch(err){ return out({ok:false, error:"server"}); }
  finally{ try{lock.releaseLock();}catch(x){} }
}
function doGet(){ return out({ok:true, service:"ManifestDigital enquiries"}); }
