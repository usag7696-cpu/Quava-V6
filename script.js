const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

window.onload = ()=>{
addMessage(`🤖 مرحبًا بك في Quava AI Ultra INTELLIGENCE 🔥

يمكنك سؤالي عن أي شيء تقريبًا:
• دول
• برمجة
• صحة
• فلوس
• نجاح
• مقالات
• شرح دروس
• حسابات

اكتب سؤالك الآن 👇`, "ai");
};

sendBtn.onclick = sendMessage;
input.addEventListener("keypress", e=>{
if(e.key==="Enter") sendMessage();
});

function sendMessage(){
let text=input.value.trim();
if(!text) return;

addMessage(text,"user");
input.value="";

setTimeout(()=>{
let response=generateResponse(text);
addMessage(response,"ai");
},300);
}

function addMessage(text,type){
let msg=document.createElement("div");
msg.className="message "+type;
msg.innerHTML=text.replace(/\n/g,"<br>");
chatBox.appendChild(msg);
chatBox.scrollTop=chatBox.scrollHeight;
}

function random(arr){
return arr[Math.floor(Math.random()*arr.length)];
}

function smartIntro(){
return random([
"🔥 سؤال قوي جدًا 👌\n\n",
"👑 خليني أشرحلك الموضوع باحتراف:\n\n",
"🚀 إجابة واضحة ومفصلة:\n\n"
]);
}

function generateCountryInfo(name){
return smartIntro() +
`🌍 ${name} دولة لها تاريخ وثقافة مميزة.

• تتميز بموقع جغرافي مهم.
• لها نظام اقتصادي يعتمد على عدة قطاعات.
• لديها ثقافة وعادات مختلفة عن غيرها.
• تمتلك معالم سياحية مشهورة.

لو تحب تفاصيل أكتر عن الاقتصاد أو التاريخ قولي 👌`;
}

function generateArticle(topic){
return smartIntro() +
`📚 مقال عن ${topic}

${topic} موضوع مهم جدًا في حياتنا اليومية.
يؤثر على المجتمع والأفراد بشكل مباشر.

من أهم النقاط المتعلقة بـ ${topic}:
• الفوائد
• التحديات
• التأثير على المستقبل

الخلاصة:
فهم ${topic} يساعدك تتطور وتاخد قرارات أفضل في حياتك.`;
}

function generateResponse(text){

let msg=text.toLowerCase();

// ===== حسابات =====
if(msg.match(/^[0-9+\-*/(). ]+$/)){
try{
return "🧮 الناتج هو: " + eval(msg);
}catch{
return "❌ العملية غير صحيحة.";
}
}

// ===== لو طلب مقال =====
if(msg.includes("اكتب مقال") || msg.includes("مقال عن")){
let topic = text.replace("اكتب مقال عن","").replace("مقال عن","");
return generateArticle(topic.trim());
}

// ===== لو سأل عن دولة =====
const knownCountries = [
"مصر","السعودية","الامارات","قطر","الكويت",
"امريكا","الولايات المتحدة","فرنسا","المانيا",
"الصين","اليابان","تركيا","ايطاليا","اسبانيا"
];

for(let c of knownCountries){
if(msg.includes(c)){
return generateCountryInfo(c);
}
}

// ===== برمجة =====
if(msg.includes("برمجة") || msg.includes("كود") || msg.includes("html") || msg.includes("css") || msg.includes("javascript")){
return smartIntro() +
"💻 البرمجة هي مهارة العصر الحديث.\n\n" +
"تبدأ بتعلم الأساسيات ثم تطبيق عملي.\n\n" +
"أفضل مسار: HTML → CSS → JavaScript → مشاريع حقيقية.";
}

// ===== فلوس =====
if(msg.includes("فلوس") || msg.includes("ربح")){
return smartIntro() +
"💰 زيادة الدخل تعتمد على مهارة قوية.\n\n" +
"تعلم مهارة رقمية + اشتغل Freelance + استمر.";
}

// ===== صحة =====
if(msg.includes("صحة") || msg.includes("رجيم") || msg.includes("تخس")){
return smartIntro() +
"💪 الصحة تعتمد على 3 أشياء:\n\n" +
"• أكل متوازن\n" +
"• رياضة منتظمة\n" +
"• نوم جيد";
}

// ===== نجاح =====
if(msg.includes("نجاح") || msg.includes("هدف")){
return smartIntro() +
"🚀 النجاح = هدف واضح + خطة + تنفيذ يومي.\n\n" +
"ابدأ صغير لكن لا تتوقف.";
}

// ===== اسم معين =====
if(msg === "يوسف هشام"){
return "يوسف هشام اسم جميل 👑 وإن شاء الله شخص ناجح ومميز.";
}

// ===== رد ذكي عام =====
return smartIntro() +
"🤖 أنا Quava AI Ultra INTELLIGENCE.\n\n" +
"اكتب سؤالك بشكل أوضح وسأعطيك إجابة مفصلة.\n\n" +
"يمكنك سؤالي عن أي موضوع تقريبًا 🔥";
}