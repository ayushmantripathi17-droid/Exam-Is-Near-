// Counts one visit per browser per day. Stores no personal data.
(function(){try{var day=new Date(Date.now()+19800000).toISOString().slice(0,10);
if(localStorage.getItem("visit-day")===day)return;
var p="projects/exam-is-near/databases/(default)/documents";
fetch("https://firestore.googleapis.com/v1/"+p+":commit?key=AIzaSyAzd_5MxraedOo_3OuczMdNOvtOk-JRQBo",{method:"POST",body:JSON.stringify({writes:[{transform:{document:p+"/siteStats/"+day,fieldTransforms:[{fieldPath:"visits",increment:{integerValue:"1"}}]}}]})}).then(function(r){if(r.ok)localStorage.setItem("visit-day",day)}).catch(function(){})}catch(e){}})();
