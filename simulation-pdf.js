/* Simulation PDF, créée dans le navigateur : aucun montant n'est envoyé. */
window.weplyPdf=function(s){
var d=new window.jspdf.jsPDF({unit:'mm',format:'a4'}),L=18,R=192,C1=142,C2=R;
var INK=[14,23,38],MUT=[74,84,102],ACC=[123,147,255],MINT=[87,237,163],BG=[244,243,240],LINE=[221,218,210];
function n(x){return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,' ');}
function e(x){return n(x)+' €';}
function T(x,X,Y,o){o=o||{};d.setFont('helvetica',o.b?'bold':'normal');d.setFontSize(o.s||10);d.setTextColor.apply(d,o.c||INK);d.text(x,X,Y,{align:o.a||'left',maxWidth:o.w,lineHeightFactor:1.35});}
function box(c,x,y,w,h,r){d.setFillColor.apply(d,c);if(r)d.roundedRect(x,y,w,h,r,r,'F');else d.rect(x,y,w,h,'F');}
d.setProperties({title:'Simulation de paie WEPLY',author:'WEPLY',subject:'Du chiffre d\'affaires au net, estimation indicative'});
/* en-tête */
box(INK,0,0,210,40);d.setDrawColor.apply(d,ACC);d.setLineWidth(1.9);d.setLineCap('round');d.setLineJoin('round');
var k=.62,x0=L-4.2,y0=6;d.lines([[3.5*k,11*k],[4.5*k,-9*k],[4.5*k,9*k],[3.5*k,-11*k]],x0+8*k,y0+11*k);
T('WEPLY',L+13,17.4,{b:1,s:15,c:[255,255,255]});
T('Simulation du '+s.date,R,17,{s:10,c:[213,219,231],a:'right'});
T('Votre simulation de paie, du chiffre d\'affaires au net',L,31,{b:1,s:16,c:[255,255,255]});
/* situation */
var y=50;T(s.metier||'Freelance',L,y,{b:1,s:13});
T(e(s.tjm)+' HT par jour, '+s.jours+' jours facturés par mois'+(s.dep?', '+e(s.dep)+' de frais professionnels par mois':'')+'.',L,y+6,{c:MUT});
/* résultat */
y=62;box(MINT,L,y,R-L,27,4);
T('Ce qui vous revient avec l\'offre de bienvenue',L+7,y+8.5,{b:1,s:10.5});
T('environ '+e(s.o.verse)+' pour un mois',L+7,y+19.5,{b:1,s:22});
T('Avant impôt sur le revenu, réserve comprise (note 1).'+(s.dep?' Salaire net '+e(s.o.net)+' et frais remboursés '+e(s.dep)+'.':''),L+7,y+24.6,{s:8.5});
/* tableau */
y=100;T('Par mois, en euros',L,y,{s:9,c:MUT});T('Offre de bienvenue',C1,y-3.5,{b:1,s:9.5,a:'right'});T('12 mois',C1,y,{s:8.5,c:MUT,a:'right'});
T('Tarif normal',C2,y-3.5,{b:1,s:9.5,a:'right'});T('ensuite',C2,y,{s:8.5,c:MUT,a:'right'});y+=3;
function row(l,f,o){o=o||{};var h=o.h||7.6;if(o.bg)box(o.bg,L-3,y,R-L+6,h);else{d.setDrawColor.apply(d,LINE);d.setLineWidth(.2);d.line(L,y,R,y);}
var Y=y+h/2+1.3;T(l,L,Y,{b:o.b,s:o.s||10});[[C1,s.o],[C2,s.t]].forEach(function(q){var v=f(q[1]);T((o.m&&v?'- ':o.p&&v?'+ ':'')+e(v)+(o.u||''),q[0],Y,{b:o.b,s:o.s||10,a:'right'});});y+=h;}
row('Chiffre d\'affaires facturé',function(){return s.ca;},{b:1,u:' HT'});
row('Frais de gestion WEPLY',function(q){return q.fr;},{m:1,u:' HT'});
if(s.dep)row('Frais professionnels mis de côté pour vous être remboursés',function(){return s.dep;},{m:1});
row('Cotisations de l\'employeur, mutuelle comprise',function(q){return q.env-q.brut;},{m:1});
row('Salaire brut',function(q){return q.brut;},{b:1,bg:BG});
row('Cotisations du salarié, mutuelle comprise',function(q){return q.brut-q.net;},{m:1});
row('Salaire net avant impôt, réserve comprise',function(q){return q.net;},{b:1,bg:BG});
if(s.dep)row('Frais professionnels remboursés',function(){return s.dep;},{p:1});
row('Ce qui vous revient (note 1)',function(q){return q.verse;},{b:1,s:12,h:10.5,bg:MINT});
/* alerte salaire minimum */
y+=7;if(s.alerte){s.alerte=s.alerte.replace(/[\u00a0\u202f]/g,' ');var a=d.setFont('helvetica','normal').setFontSize(9).splitTextToSize(s.alerte,R-L-10);box([255,241,214],L,y-3,R-L,a.length*4.3+5,3);T(a,L+5,y+2,{s:9,c:[90,58,0]});y+=a.length*4.3+8;}
/* notes */
function p(x,o){o=o||{};d.setFont('helvetica',o.b?'bold':'normal');d.setFontSize(o.s||8.8);var a=d.splitTextToSize(x,R-L);T(a,L,y,{b:o.b,s:o.s||8.8,c:o.b?INK:MUT});y+=a.length*(o.s||8.8)*.4763+2.2;}
p('Ce qu\'il faut savoir',{b:1,s:11});
p('1. En CDI, la convention collective (article 21.3) impose de mettre de côté une réserve égale à 10 % du salaire de base. Elle est comprise dans ces montants et vous est versée plus tard : le virement du mois est donc plus bas.');
if(s.dep)p('2. Les frais professionnels sont remboursés sur justificatifs. Ce sont des dépenses que vous avez déjà payées.');
p('Offre de bienvenue, pour tout contrat signé avant le 31 mars 2027 : 2 % du CA HT, plafonnés à 99 € HT par mois pendant 12 mois. Ensuite 4 %, plafonnés à 249 € HT.');
p('Hypothèses : taux de cotisations 2027, statut cadre, entreprise de moins de 50 salariés, accidents du travail 1 %, prévoyance 1,5 %, mutuelle 60 € partagés pour moitié.');
p('Estimation indicative, sans valeur contractuelle. Elle ne tient pas compte de votre impôt sur le revenu ni de votre situation personnelle, que nous regardons ensemble en rendez-vous.');
/* rendez-vous */
y=Math.min(Math.max(y+2,246),258);box(ACC,L,y,R-L,20,4);
T('Vérifier ces chiffres avec nous, 30 min en visio',L+7,y+8.5,{b:1,s:12.5});T('Sans engagement. Cliquez ici pour choisir votre créneau.',L+7,y+14.5,{s:10});
d.link(L,y,R-L,20,{url:'https://calendly.com/rh-pikkers/diagnostic-freelance-it-weply?utm_source=weply.eu&utm_medium=pdf&utm_content=simulation'});
T('WEPLY SAS, 66 avenue des Champs-Élysées, 75008 Paris. SIREN 944 952 472. contact@weply.eu. weply.eu',105,288,{s:8,c:MUT,a:'center'});
return d;};
