export const WEB_APP_HTML = String.raw`<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="referrer" content="no-referrer">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Pretty Dogs">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon-v3.png">
<link rel="icon" type="image/png" sizes="180x180" href="/apple-touch-icon-v3.png">
<link rel="manifest" href="/manifest.webmanifest">
<title>Pretty Dogs — Groomer Assistant</title>
<style>
:root{color-scheme:light;--ink:#111;--muted:#767676;--line:#e7e7e7;--soft:#f5f5f5;--white:#fff;--black:#111;--radius:16px}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:#fff;color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
body{padding:0;overscroll-behavior-y:contain}
button,input,textarea,select{font:inherit}
button{cursor:pointer}
button:focus-visible,[role=button]:focus-visible{outline:2px solid #111;outline-offset:3px}
.shell{display:grid;grid-template-columns:238px minmax(0,1fr);min-height:100vh}
.sidebar{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;padding:29px 17px 20px 22px;border-right:1px solid var(--line);background:#fff}
.logo-lockup{display:flex;gap:11px;align-items:center;padding:0 9px 35px}
.logo-mark{display:grid;place-items:center;width:38px;height:38px;background:#111;color:#fff;border-radius:12px;font-size:12px;font-weight:800;letter-spacing:-.06em}
.logo-name{font-size:12px;font-weight:800;letter-spacing:.13em}
.logo-caption{margin-top:5px;font-size:9px;color:#8b8b8b;letter-spacing:.12em}
.nav-label{font-size:9px;letter-spacing:.16em;color:#929292;padding:0 10px 12px;font-weight:750}
.side-nav{display:grid;gap:5px}
.tab{display:flex;align-items:center;gap:12px;width:100%;border:0;background:transparent;color:#666;text-align:left;padding:13px 12px;border-radius:10px;font-size:12px;font-weight:650;transition:background .14s,color .14s}
.tab-symbol{width:20px;flex:0 0 20px;font-size:18px;line-height:1;text-align:center;font-weight:400}
.tab.active{background:#111;color:#fff}
.sidebar-bottom{margin-top:auto;padding:16px 10px 4px;border-top:1px solid var(--line)}
.statusline{display:flex;align-items:center;gap:8px;font-size:10px;letter-spacing:.04em;color:#858585}
.status-dot{width:6px;height:6px;border-radius:50%;background:#111}
.sidebar-footnote{font-size:10px;line-height:1.5;color:#a0a0a0;margin-top:10px}
.app-main{min-width:0;width:100%;max-width:1260px;margin:0 auto;padding:0 46px 32px}
.page-header{padding:33px 0 25px;border-bottom:1px solid var(--line)}
.header-overline{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:9px;font-weight:750;letter-spacing:.15em;color:#8a8a8a;text-transform:uppercase}
.header-date{font-size:10px;letter-spacing:.04em;color:#777;font-weight:500;text-transform:none}
h1{font-size:37px;line-height:1.06;letter-spacing:-.055em;margin:26px 0 7px;font-weight:780}
.subtitle{font-size:13px;line-height:1.5;color:var(--muted)}
.mobile-nav{display:none}
main{min-height:300px;padding-top:25px}
.loading,.empty,.notice{padding:34px 20px;text-align:center;border:1px solid var(--line);border-radius:var(--radius);color:var(--muted);font-size:13px;line-height:1.5;background:#fff}
.notice{color:#222;text-align:left;max-width:600px;line-height:1.65}
.error{margin:10px 0;padding:12px 14px;border:1px solid #d5d5d5;border-radius:10px;font-size:13px}
.dashboard-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(250px,.9fr);gap:14px;align-items:stretch}
.dashboard-earnings{padding:19px 22px;margin-bottom:14px}
.dashboard-earnings .money{margin:8px 0 2px}
.dashboard-actions{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}
.dashboard-actions .btn{flex:1 1 170px}
.backup-tools{margin:0 0 17px;padding:10px 13px;border:1px solid var(--line);border-radius:12px;background:#fff}
.backup-tools summary{cursor:pointer;font-size:11px;font-weight:700;color:#555;list-style-position:inside}
.backup-tools[open] summary{margin-bottom:10px}
.backup-tools-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.backup-tools-actions .inlineaction{margin:0}
.backup-preview{margin-top:10px;padding:10px;border:1px solid var(--line);border-radius:9px}
.backup-preview strong{display:block;font-size:12px;margin-bottom:6px}
.backup-preview .inlineaction{margin-top:9px}
.service-template-box{margin:14px 0;padding:11px 12px;border:1px solid var(--line);border-radius:11px;background:#fafafa}
.service-template-box summary{cursor:pointer;font-size:12px;font-weight:800;list-style-position:inside}
.service-template-box[open] summary{margin-bottom:10px}
.service-template-box .service-choice-controls{margin-top:8px}
.hero{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius);padding:24px;background:#fff;margin-bottom:14px}
.hero.dark{background:#111;color:#fff;border-color:#111}
.hero .eyebrow{color:#888}
.hero.dark .eyebrow{color:#b7b7b7}
.hero-heading{font-size:23px;font-weight:760;letter-spacing:-.045em;margin:12px 0 9px;line-height:1.16}
.hero-desc{font-size:12px;line-height:1.55;color:#777;max-width:400px}
.hero.dark .hero-desc{color:#b8b8b8}
.hero-meta{display:flex;flex-wrap:wrap;gap:7px;margin-top:22px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:7px 10px;border:1px solid #e6e6e6;border-radius:999px;font-size:10px;color:#555;background:#fff}
.hero.dark .chip{border-color:#414141;background:#1d1d1d;color:#ededed}
.eyebrow{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:750}
.money{font-size:38px;letter-spacing:-.06em;font-weight:790;margin:12px 0 3px;font-variant-numeric:tabular-nums;line-height:1.1}
.smallmuted{color:var(--muted);font-size:11px;line-height:1.5}
.metricgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0 30px}
.metric{border:1px solid var(--line);border-radius:13px;padding:16px 15px;min-width:0;background:#fff}
.metric .value{font-size:25px;font-weight:780;letter-spacing:-.05em;margin-bottom:8px;line-height:1}
.metric .label{font-size:10px;color:var(--muted);line-height:1.3}
.sectionhead{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:27px 0 13px}
h2{font-size:18px;letter-spacing:-.04em;margin:0;font-weight:760}
.count{font-size:10px;color:var(--muted)}
.list{border-top:1px solid var(--line)}
.item{display:flex;align-items:center;gap:13px;padding:16px 2px;border-bottom:1px solid var(--line);min-width:0}
.time{flex:0 0 48px;font-size:12px;font-weight:760;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.itembody{min-width:0;flex:1}
.itemtitle{font-size:13px;font-weight:720;overflow-wrap:anywhere}
.itemmeta{font-size:11px;color:var(--muted);margin-top:5px;line-height:1.45}
.visit-record-trigger{display:block;width:100%;padding:0;border:0;background:transparent;color:inherit;text-align:left}
.visit-record-trigger .itemtitle{display:block}
.visit-record-trigger .itemmeta{display:block}
.visit-record-hint{display:block;margin-top:8px;color:#666;font-size:10px;font-weight:650}
.visit-detail-panel{margin-top:12px;padding:13px;border:1px solid var(--line);border-radius:10px;background:#fafafa}
.visit-detail-panel[hidden]{display:none}
.visit-detail-heading{font-size:11px;font-weight:800;margin-bottom:9px}
.visit-service-line,.visit-detail-total{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #e9e9e9;font-size:11px;line-height:1.4}
.visit-service-line strong,.visit-detail-total strong{white-space:nowrap;font-size:11px}
.visit-detail-total{font-weight:750;border-bottom:0;padding-bottom:2px}
.visit-detail-meta{font-size:10px;line-height:1.5;color:#666;margin-top:9px}
.visit-detail-empty{font-size:11px;line-height:1.5;color:#666}
.status{font-size:9px;letter-spacing:.02em;border:1px solid #dedede;padding:6px 8px;border-radius:7px;white-space:nowrap;color:#555;background:#fff}
.btn{border:1px solid var(--black);background:var(--black);color:#fff;border-radius:10px;padding:12px 15px;font-size:12px;font-weight:720;transition:opacity .15s}
.btn.secondary{background:#fff;color:#111;border-color:var(--line)}
.btn.full{width:100%;margin-top:15px}
.btn:disabled{opacity:.5;cursor:default}
.inlineaction{display:inline-block;margin-top:9px;padding:8px 11px;border:1px solid #d8d8d8;border-radius:8px;background:#fff;color:#111;font-size:10px;font-weight:750}
.searchbar{display:flex;gap:8px;margin-bottom:18px}
.searchbar input,.field input,.field textarea,.field select,.range{width:100%;border:1px solid var(--line);background:#fff;color:#111;border-radius:10px;padding:12px 13px;outline:none;font-size:13px}
.searchbar input:focus,.field input:focus,.field textarea:focus,.field select:focus{border-color:#777}
.searchbar button{border:1px solid #111;background:#111;color:#fff;border-radius:10px;padding:0 17px;font-size:12px;font-weight:700}
.pet-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.pet-card{display:flex;align-items:center;gap:11px;padding:10px;border:1px solid var(--line);border-radius:14px;overflow:hidden;cursor:pointer;min-width:0;background:#fff;transition:transform .16s,border-color .16s}
.pet-card:hover{border-color:#bababa;transform:translateY(-1px)}
.pet-cover{width:58px;height:58px;flex:0 0 58px;aspect-ratio:1;background:#f3f3f3;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;border-radius:10px}
.pet-cover img{width:100%;height:100%;object-fit:cover;display:block}
.pet-cover-placeholder{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:21px;font-weight:800;letter-spacing:-.09em;color:#b6b6b6}
.pet-card-body{padding:0;min-width:0;flex:1}
.petname{font-size:14px;font-weight:760;letter-spacing:-.025em;overflow-wrap:anywhere}
.petbreed{font-size:11px;line-height:1.4;color:var(--muted);margin-top:4px;overflow-wrap:anywhere}
.pet-foot{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:13px;padding-top:10px;border-top:1px solid #eee;color:#999;font-size:9px}
.arrow{font-size:17px;color:#777}
.back{border:0;padding:0;margin:0 0 22px;background:transparent;color:#666;font-size:12px}
.profile-hero{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px;align-items:end;margin-bottom:22px;padding:23px;border:1px solid var(--line);border-radius:var(--radius)}
.detailtitle{font-size:32px;font-weight:790;letter-spacing:-.055em;margin:10px 0 8px;line-height:1.1}
.detailbreed{font-size:12px;color:var(--muted);margin-bottom:0}
.profile-mark{width:86px;height:86px;border-radius:12px;background:var(--soft);display:grid;place-items:center;overflow:hidden;font-size:24px;color:#aaa;font-weight:800;letter-spacing:-.08em}
.profile-mark img{width:100%;height:100%;object-fit:cover}
.detailsection{padding:20px 0;border-top:1px solid var(--line)}
.detailsection h3{font-size:9px;color:var(--muted);font-weight:780;letter-spacing:.14em;text-transform:uppercase;margin:0 0 13px}
.detailrow{display:grid;grid-template-columns:36% 1fr;gap:14px;padding:9px 0;font-size:12px;line-height:1.5}
.detailrow .key{color:var(--muted)}
.detailrow .val{white-space:pre-wrap;overflow-wrap:anywhere}
.periods{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 18px}
.pill{padding:9px 12px;border:1px solid var(--line);border-radius:999px;background:#fff;font-size:11px;color:#555}
.pill.active{background:#111;border-color:#111;color:#fff}
.earning-overview{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,.65fr);gap:12px}
.earningrow{display:grid;grid-template-columns:1fr auto;gap:10px;padding:15px 1px;border-bottom:1px solid var(--line)}
.earningname{font-size:12px;font-weight:700}
.earningdate{font-size:10px;color:var(--muted);margin-top:5px}
.earningamount{text-align:right;font-size:12px;font-weight:780;white-space:nowrap}
.earningbase{font-size:10px;color:var(--muted);margin-top:5px}
.photo-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:12px 0 15px}
.photo-tile{aspect-ratio:1;overflow:hidden;border-radius:9px;border:1px solid var(--line);background:var(--soft);display:flex;align-items:center;justify-content:center}
.photo-tile img{width:100%;height:100%;object-fit:cover;display:block}
.filelabel{display:inline-flex;position:relative;overflow:hidden;align-items:center;justify-content:center}
.filelabel input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}
.formtextarea{width:100%;min-height:95px;resize:vertical;border:1px solid var(--line);border-radius:10px;padding:12px;font:inherit;font-size:12px;line-height:1.5;color:#111;background:#fff}
.cardform,.petform{margin-top:14px}
.cardform .field,.petform .field{display:block;margin:13px 0}
.cardform .field span,.petform .field span{display:block;font-size:10px;color:var(--muted);margin-bottom:6px}
.petform .field input,.petform .field select{width:100%;border:1px solid var(--line);border-radius:10px;padding:12px;background:#fff;color:#111;font:inherit;font-size:13px}
.metricgrid.compact{margin-top:12px;margin-bottom:19px}
.visits-date{font-size:10px;letter-spacing:.12em;color:#888;text-transform:uppercase;font-weight:750;margin:23px 0 6px}
.history-card{border:1px solid var(--line);border-radius:12px;padding:15px;margin:9px 0;background:#fff}
.history-photos{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:12px}
.history-photo{aspect-ratio:1;border-radius:8px}
.appointment-pet-search{display:flex;gap:8px;margin:12px 0 8px}
.appointment-pet-search input{flex:1;min-width:0;border:1px solid var(--line);border-radius:9px;padding:10px 11px;font:inherit;font-size:12px}
.history-filters{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:0 0 18px}
.history-filters label{display:block;min-width:0}
.history-filters label span{display:block;font-size:10px;color:var(--muted);margin:0 0 5px}
.history-filters select{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 11px;background:#fff;color:#111;font:inherit;font-size:12px}
.history-photo-details{margin-top:10px;padding-top:8px;border-top:1px solid #eee}
.history-photo-details>summary{cursor:pointer;font-size:11px;color:var(--muted);font-weight:700;list-style:none}
.history-photo-details>summary::-webkit-details-marker{display:none}
.history-photo-details>summary:after{content:"＋";float:right}
.history-photo-details[open]>summary:after{content:"−"}
.history-photo-section{margin-top:10px}
.history-photo-row{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:34px;font-size:11px;color:var(--muted)}
.history-photo-row .inlineaction{margin:0;padding:6px 9px}
.history-photo-section .history-photos{margin:6px 0 10px}
.history-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.history-name{font-size:13px;font-weight:760}
.history-meta{font-size:10px;color:var(--muted);margin-top:5px;line-height:1.5}
.history-time{text-align:right;font-size:12px;font-weight:760;white-space:nowrap}
.history-procedures{font-size:11px;line-height:1.55;color:#555;margin-top:12px;padding-top:10px;border-top:1px solid #eee;white-space:pre-wrap}
.action-form{padding:18px;border:1px solid var(--line);border-radius:13px;margin:17px 0}
.service-picker{padding:16px;border:1px solid var(--line);border-radius:14px;margin:17px 0;background:#fff}
.service-picker-heading{font-size:12px;font-weight:800;margin:17px 0 9px}
.service-choice-list{display:grid;gap:8px}
.service-choice{display:grid;grid-template-columns:23px minmax(0,1fr);gap:10px;padding:12px;border:1px solid var(--line);border-radius:11px;min-width:0}
.service-choice:has(input:checked){border-color:#111;background:#fafafa}
.service-choice>input[type=checkbox],.service-choice>input[type=radio]{width:18px;height:18px;margin:2px 0 0;accent-color:#111}
.service-choice-body{min-width:0}
.service-choice-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.service-choice-name{font-size:12px;font-weight:780;line-height:1.35}
.service-choice-price-label{font-size:11px;font-weight:750;white-space:nowrap}
.service-choice-note{font-size:10px;line-height:1.45;color:var(--muted);margin-top:5px}
.service-choice-controls{display:grid;grid-template-columns:minmax(0,1fr) minmax(105px,.58fr);gap:8px;margin-top:10px}
.service-choice-controls.single{grid-template-columns:minmax(0,1fr)}
.service-choice-controls label{display:block;min-width:0}
.service-choice-controls label span{display:block;font-size:9px;color:var(--muted);margin-bottom:5px}
.service-choice-controls select,.service-choice-controls input{width:100%;min-width:0;border:1px solid var(--line);border-radius:8px;padding:9px;background:#fff;color:#111;font:inherit;font-size:12px}
.service-total-box{display:grid;grid-template-columns:minmax(0,1fr) minmax(120px,.55fr);gap:10px;align-items:center;padding:13px 0;border-top:1px solid var(--line);margin-top:14px}
.service-total-label{font-size:12px;font-weight:780}
.service-total-help{font-size:10px;color:var(--muted);line-height:1.45;margin-top:4px}
.service-total-box input{width:100%;min-width:0;border:1px solid var(--line);border-radius:9px;padding:11px;background:#fff;color:#111;font:inherit;font-size:15px;font-weight:780}
.service-commission-preview{font-size:11px;line-height:1.5;color:#555;margin-top:7px}
.service-confirm-box{padding:14px;border:1px solid #111;border-radius:11px;margin-top:14px}
.service-confirm-box[hidden]{display:none}
.service-confirm-title{font-size:13px;font-weight:800;margin-bottom:8px}
.service-confirm-line{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid var(--line);font-size:11px;line-height:1.4}
.service-confirm-line strong{white-space:nowrap}
.service-confirm-total{display:flex;justify-content:space-between;gap:12px;margin-top:12px;font-size:14px;font-weight:800}
.service-confirm-earned{font-size:11px;color:#555;margin-top:6px}
.breed-variant-field{display:none}
.breed-variant-help{font-size:10px;line-height:1.45;color:var(--muted);margin-top:6px}
footer{border-top:1px solid var(--line);margin-top:38px;padding-top:14px;color:#a0a0a0;font-size:9px;letter-spacing:.12em;display:flex;justify-content:space-between}
.auth-card{max-width:460px;margin:0 auto;padding:26px}
.auth-logo{display:grid;place-items:center;width:46px;height:46px;margin-bottom:26px;border-radius:14px;background:#111;color:#fff;font-size:14px;font-weight:800;letter-spacing:-.07em}
.auth-copy{font-size:12px;line-height:1.65;color:var(--muted);margin:11px 0 23px}
.auth-field{display:block;margin:18px 0}
.auth-field span{display:block;font-size:10px;color:var(--muted);margin-bottom:7px}
.auth-field input{width:100%;border:1px solid var(--line);border-radius:10px;padding:14px;font-size:14px;background:#fff;color:#111}
.auth-error{display:none;padding:11px 13px;margin:10px 0 4px;border:1px solid #d5d5d5;border-radius:9px;color:#333;font-size:12px;line-height:1.5}
.logged-out .shell{grid-template-columns:minmax(0,1fr)}
.logged-out .sidebar,.logged-out .mobile-nav,.logged-out .app-main footer,.logged-out .logout-btn{display:none}
.logged-out .app-main{max-width:850px;padding:0 24px}
.logged-out .page-header{margin-bottom:0}
.logout-btn{border:0;background:transparent;color:#8a8a8a;font-size:10px;padding:5px 0}
.logout-btn:hover{color:#111}
.header-date{margin-left:auto}
@media(max-width:980px){.shell{grid-template-columns:205px minmax(0,1fr)}.sidebar{padding-left:13px;padding-right:12px}.app-main{padding-left:26px;padding-right:26px}.pet-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dashboard-grid{grid-template-columns:1fr}}
@media(max-width:660px){
  .history-photos{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  body{padding-bottom:calc(70px + env(safe-area-inset-bottom))}
  .header-date{display:none}
  .shell{display:block;min-height:100vh}
  .sidebar{display:none}
  .app-main{padding:0 18px 18px}
  .page-header{padding:23px 0 18px}
  .header-overline{font-size:8px}
  h1{font-size:31px;margin:21px 0 7px}
  .subtitle{font-size:12px}
  main{padding-top:19px;min-height:280px}
  .mobile-nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));position:fixed;z-index:20;bottom:0;left:0;right:0;padding:8px 8px calc(8px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line);gap:3px}
  .mobile-nav .tab{display:flex;flex-direction:column;justify-content:center;gap:5px;padding:7px 2px;border-radius:9px;font-size:9px;text-align:center;align-items:center}
  .mobile-nav .tab-symbol{font-size:17px;width:auto;flex:none}
  .metricgrid{gap:7px;margin-bottom:24px}
  .metric{padding:13px 10px;border-radius:12px}
  .metric .value{font-size:22px}
  .metric .label{font-size:9px}
  .hero{padding:19px;border-radius:14px}
  .hero-heading{font-size:21px}
  .money{font-size:34px}
  .dashboard-grid{gap:0}
  .dashboard-actions{gap:7px}
  .dashboard-actions .btn{flex:1 1 100%}
  .backup-tools{padding:9px 10px}
  .visit-filters{gap:7px}
  .visit-filters select,.visit-filters input{padding:10px 8px;font-size:11px}
  .pet-grid{grid-template-columns:1fr;gap:8px}
  .pet-card{border-radius:12px;padding:8px;gap:9px}
  .pet-cover{width:48px;height:48px;flex-basis:48px;aspect-ratio:1}
  .pet-card-body{padding:0}
  .petname{font-size:13px}
  .petbreed{font-size:10px}
  .profile-hero{padding:17px;gap:12px}
  .detailtitle{font-size:28px}
  .profile-mark{width:70px;height:70px}
  .detailrow{grid-template-columns:40% 1fr;font-size:11px;gap:9px}
  .photo-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  .earning-overview{grid-template-columns:1fr}
  .history-card{padding:13px}
  .history-filters{grid-template-columns:1fr 1fr;gap:7px}
  footer{margin-top:28px;font-size:8px}
}
@media(min-width:661px) and (max-width:820px){.app-main{padding-left:20px;padding-right:20px}.shell{grid-template-columns:185px minmax(0,1fr)}.logo-name{font-size:10px}.tab{gap:8px;padding:12px 9px}.tab-symbol{width:16px;flex-basis:16px}.pet-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.calendar-toolbar{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;gap:10px;margin:0 0 14px}
.calendar-month-title{text-align:center;font-size:18px;font-weight:780;letter-spacing:-.035em;text-transform:capitalize}
.calendar-month-btn{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line);border-radius:11px;background:#fff;color:#111;font-size:22px}
.calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.calendar-weekdays{margin-bottom:6px}
.calendar-weekday{text-align:center;padding:8px 0;font-size:10px;color:var(--muted);font-weight:750}
.calendar-day{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;min-height:76px;padding:8px 3px;border:1px solid var(--line);border-radius:10px;background:#fff;color:#111;text-align:center}
.calendar-day.is-working{border-color:#111;background:#f7f7f7}
.calendar-day.is-selected{outline:2px solid #111;outline-offset:1px}
.calendar-day.is-empty{border-color:transparent;background:transparent;pointer-events:none}
.calendar-day.is-multi-selected{background:#111!important;color:#fff!important;border-color:#111!important;outline:2px solid #111;outline-offset:1px}
.calendar-day.is-multi-selected .calendar-day-number{background:#fff!important;color:#111!important}
.calendar-multi-toolbar{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 13px}
.calendar-multi-panel{margin-top:14px;padding:15px;border:1px solid var(--line);border-radius:14px;background:#fafafa}
.calendar-multi-panel[hidden]{display:none}
.calendar-multi-panel .calendar-time-fields{margin-top:12px}
.calendar-multi-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.calendar-multi-actions .btn{flex:1}
.calendar-day-number{font-size:13px;font-weight:780}
.calendar-day-time{font-size:9px;color:#555;line-height:1.2;font-variant-numeric:tabular-nums}
.calendar-day-dot{width:5px;height:5px;border-radius:50%;background:#111;display:block}
.calendar-day.is-selected .calendar-day-number{background:#111;color:#fff;border-radius:50%;width:24px;height:24px;display:grid;place-items:center}
.calendar-summary{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:14px 0 22px;padding:13px 14px;border:1px solid var(--line);border-radius:12px;font-size:12px}
.calendar-editor{padding:18px;border:1px solid var(--line);border-radius:14px;margin-top:18px}
.calendar-editor-title{font-size:17px;font-weight:780;letter-spacing:-.035em;margin:7px 0}
.calendar-time-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:16px}
.calendar-time-field{display:block;min-width:0}
.calendar-time-field span{display:block;margin-bottom:7px;font-size:10px;color:var(--muted)}
.calendar-time-input{width:100%;min-width:0;border:1px solid var(--line);border-radius:10px;padding:12px;background:#fff;color:#111;font:inherit;font-size:14px}
.calendar-editor-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.calendar-editor-actions .btn{margin-top:0}
.calendar-helper{margin-top:12px;font-size:11px;line-height:1.5;color:var(--muted)}
.calendar-day.is-weekend:not(.is-working) .calendar-day-number{color:#898989}
.calendar-day.is-weekend:not(.is-working){background:#fafafa}
.calendar-day.is-today{box-shadow:inset 0 0 0 1px #777}
.calendar-day.is-today .calendar-day-number{border:1px solid #111;border-radius:50%;width:25px;height:25px;display:grid;place-items:center}
.calendar-day.is-working .calendar-day-number{background:#111;color:#fff;border-radius:50%;width:25px;height:25px;display:grid;place-items:center}
.calendar-day.is-working .calendar-day-dot{background:#111}
.calendar-day.is-working.is-selected .calendar-day-number{background:#fff;color:#111}
.calendar-day-dot{width:6px;height:6px;border-radius:50%;background:#111;display:block}
.calendar-appointment-count{font-size:8px;font-weight:750;color:#555;line-height:1}
.calendar-day.is-selected{outline:2px solid #111;outline-offset:1px}
.calendar-legend{display:flex;flex-wrap:wrap;gap:12px;margin:14px 0 4px;color:#666;font-size:10px}
.calendar-legend-item{display:inline-flex;align-items:center;gap:6px}
.calendar-legend-mark{display:inline-block;width:10px;height:10px;border:1px solid #ccc;border-radius:3px;background:#fff}
.calendar-legend-mark.working{background:#111;border-color:#111}
.calendar-legend-mark.today{border:2px solid #777;border-radius:50%}
.calendar-day-appointments{margin:20px 0 25px;padding-top:16px;border-top:1px solid var(--line)}
.appointment-card{display:grid;grid-template-columns:56px minmax(0,1fr) auto;align-items:center;gap:11px;padding:13px 0;border-bottom:1px solid var(--line)}
.appointment-card-time{font-size:13px;font-weight:780;font-variant-numeric:tabular-nums}
.appointment-card-name{font-size:12px;font-weight:750;overflow-wrap:anywhere}
.appointment-card-meta{font-size:10px;line-height:1.45;color:var(--muted);margin-top:4px}
.appointment-card .inlineaction{margin-top:0;white-space:nowrap}
.appointment-form{padding:18px;border:1px solid var(--line);border-radius:14px;margin:17px 0 24px;background:#fff}
.appointment-form h2{font-size:17px;margin:7px 0}
.appointment-form .field{display:block;margin:13px 0}
.appointment-form .field span{display:block;font-size:10px;color:var(--muted);margin-bottom:6px}
.appointment-form .field input,.appointment-form .field select{width:100%;min-width:0;border:1px solid var(--line);border-radius:10px;padding:12px;background:#fff;color:#111;font:inherit;font-size:13px}
.appointment-form-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.appointment-form-actions .btn{margin-top:0}
.appointment-form-error{display:none;margin:10px 0 0;padding:10px 12px;border:1px solid #d9d9d9;border-radius:9px;color:#222;font-size:11px;line-height:1.5}
.inlineaction.primary-action{border-color:#111;background:#111;color:#fff;padding:9px 12px;font-size:11px}
.calendar-time-help{margin-top:10px;padding:11px 12px;border-radius:10px;background:#f7f7f7;font-size:10px;line-height:1.5;color:#555}
.history-photo-label{margin-top:12px}
.photo-purpose .filelabel{margin-top:12px}
.photo-purpose .btn.full{margin-top:12px}
@media(max-width:480px){.sectionhead:has(#add-appointment){align-items:stretch;flex-direction:column}.sectionhead #add-appointment{width:100%}.appointment-card{grid-template-columns:46px minmax(0,1fr);gap:8px}.appointment-card>.inlineaction,.appointment-card>.status{grid-column:2;justify-self:start}.calendar-day{min-height:62px}}
/* Clear calendar states: work day, weekend, today and selected date. */
.calendar-day{min-height:72px;transition:background .12s,outline-color .12s}
.calendar-day.is-working{background:#f0f0f0;border-color:#bdbdbd;border-bottom:2px solid #111}
.calendar-day.is-working .calendar-day-number{background:#111;color:#fff;border-radius:50%;width:25px;height:25px;display:grid;place-items:center}
.calendar-day.is-weekend:not(.is-working){background:#fafafa}
.calendar-day.is-weekend:not(.is-working) .calendar-day-number{color:#999}
.calendar-day.is-today{box-shadow:inset 0 0 0 2px #999}
.calendar-day.is-selected{outline:2px solid #111;outline-offset:1px}
.calendar-day.is-working.is-selected .calendar-day-number{background:#fff;color:#111}
.calendar-legend-mark.selected{outline:2px solid #111;outline-offset:1px}
@media(max-width:660px){
  .calendar-grid{gap:4px}
  .calendar-day{min-height:58px;padding:6px 1px;border-radius:8px;gap:3px}
  .calendar-day-number{font-size:12px}
  .calendar-day.is-working .calendar-day-number{width:22px;height:22px}
  .calendar-day-dot{width:5px;height:5px}
  .calendar-appointment-count{font-size:7px}
  .calendar-month-title{font-size:15px}
  .calendar-legend{gap:9px;font-size:9px}
  .appointment-card{grid-template-columns:43px minmax(0,1fr);gap:8px}
  .appointment-card .inlineaction,.appointment-card .status{grid-column:2;justify-self:start}
  .appointment-form{padding:14px}
}
#add-appointment{white-space:nowrap}
@media(max-width:660px){#add-appointment{padding:10px 9px;font-size:10px}}
.calendar-legend-mark.selected{outline:2px solid #111;outline-offset:1px}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important}}
</style>
</head>
<body>
<div class="shell">
  <aside class="sidebar">
    <div class="logo-lockup"><div class="logo-mark">PD</div><div><div class="logo-name">PRETTY DOGS</div><div class="logo-caption">GROOMER SPACE</div></div></div>
    <div class="nav-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
    <nav class="side-nav" aria-label="Основная навигация">
      <button class="tab active" data-screen="today"><span class="tab-symbol">⌂</span><span>Главное</span></button>
      <button class="tab" data-screen="calendar"><span class="tab-symbol">▦</span><span>Календарь</span></button>
      <button class="tab" data-screen="pets"><span class="tab-symbol">◈</span><span>Питомцы</span></button>
      <button class="tab" data-screen="visits"><span class="tab-symbol">↗</span><span>Визиты</span></button>
      <button class="tab" data-screen="earnings"><span class="tab-symbol">₽</span><span>Заработок</span></button>
       <button class="tab" data-screen="service-times"><span class="tab-symbol">◷</span><span>Время услуг</span></button>
    </nav>
    <div class="sidebar-bottom"><div class="statusline"><span class="status-dot"></span><span>Личное рабочее пространство</span></div><div class="sidebar-footnote">Все данные остаются в базе Pretty Dogs.</div></div>
  </aside>
  <div class="app-main">
    <header class="page-header">
      <div class="header-overline"><span>PRETTY DOGS / STUDIO</span><span class="header-date" id="header-date"></span><button class="logout-btn" id="logout-btn" type="button">Выйти ↗</button></div>
      <h1 id="page-title">Главное</h1>
      <div class="subtitle" id="page-subtitle">Твой рабочий день — в одном месте.</div>
    </header>
    <main id="content"><div class="loading">Загружаю данные…</div></main>
    <footer><span>PRETTY DOGS · GROOMER SPACE</span></footer>
  </div>
  <nav class="mobile-nav" aria-label="Основная навигация">
    <button class="tab active" data-screen="today"><span class="tab-symbol">⌂</span><span>Главное</span></button>
    <button class="tab" data-screen="calendar"><span class="tab-symbol">▦</span><span>Календарь</span></button>
    <button class="tab" data-screen="pets"><span class="tab-symbol">◈</span><span>Питомцы</span></button>
    <button class="tab" data-screen="visits"><span class="tab-symbol">↗</span><span>Визиты</span></button>
    <button class="tab" data-screen="earnings"><span class="tab-symbol">₽</span><span>Доход</span></button>
     <button class="tab" data-screen="service-times"><span class="tab-symbol">◷</span><span>Время</span></button>
  </nav>
</div>
<script>
(function(){
  const content = document.getElementById("content");
  const title = document.getElementById("page-title");
  const subtitle = document.getElementById("page-subtitle");
  let currentScreen = "today";
  let petQuery = "";
  let visitsSearchQuery = "";
  let visitsStatusFilter = "all";
  let visitsMonthFilter = "";
  let earningsRange = "month";
  let earningsYear = Number(moscowISODate().slice(0,4));
  let earningsMonth = Number(moscowISODate().slice(5,7));
  let serviceTimeQuery = "";
  let calendarMonth = "";
  let calendarSelectedDate = "";
  let calendarMultiSelectMode = false;
  let calendarSelectedDates = new Set();
  let objectUrls = [];
  let photoObservers = [];
  let sessionToken = "";
  try { sessionToken = localStorage.getItem("pretty-dogs-session") || ""; } catch(e) {}

  const headerDate = document.getElementById("header-date");
  if (headerDate) {
    headerDate.textContent = new Intl.DateTimeFormat("ru-RU", {
      weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Moscow"
    }).format(new Date());
  }
  const logoutButton = document.getElementById("logout-btn");
  if (logoutButton) {
    logoutButton.addEventListener("click",function() {
      sessionToken = "";
      try { localStorage.removeItem("pretty-dogs-session"); } catch(e) {}
      clearObjectUrls();
      renderLogin();
    });
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function(ch){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
    });
  }
  function money(value) {
    return new Intl.NumberFormat("ru-RU",{maximumFractionDigits:2}).format(Number(value || 0)) + " ₽";
  }
  function dateText(value) {
    if (!value || value.length < 10) return value || "";
    return value.slice(8,10) + "." + value.slice(5,7) + "." + value.slice(0,4);
  }
  function setHead(name, sub) {
    title.textContent = name;
    subtitle.textContent = sub || "";
    const activeScreen = currentScreen === "pet-detail" ? "pets" : currentScreen;
    document.querySelectorAll(".tab").forEach(function(tab){
      tab.classList.toggle("active", tab.dataset.screen === activeScreen);
    });
  }
  function authHeaders() {
    if (sessionToken) return {"Authorization":"Bearer " + sessionToken};
    return {};
  }
  function clearObjectUrls() {
    photoObservers.forEach(function(observer) { observer.disconnect(); });
    photoObservers = [];
    objectUrls.forEach(function(url) { URL.revokeObjectURL(url); });
    objectUrls = [];
  }
  async function loadPrivatePhoto(image, photoId, photoType) {
    if (!image || !photoId) return;
    const collection = photoType === "visit" ? "visit-photos" : photoType === "cover" ? "pet-cover-photos" : "grooming-photos";
    try {
      const response = await fetch("/api/" + collection + "/" + Number(photoId) + "/image", {
        headers: authHeaders(), cache: "no-store", credentials: "same-origin"
      });
      if (!response.ok) return;
      const imageUrl = URL.createObjectURL(await response.blob());
      objectUrls.push(imageUrl);
      image.src = imageUrl;
      image.style.display = "block";
      const fallback = image.parentNode && image.parentNode.querySelector("[data-photo-fallback]");
      if (fallback) fallback.style.display = "none";
    } catch(error) {
      console.error("Could not load grooming photo:", error);
    }
  }
  function loadPrivatePhotoWhenVisible(image, photoId, photoType) {
    if (!image || !photoId) return;
    if (typeof IntersectionObserver === "undefined") {
      loadPrivatePhoto(image, photoId, photoType);
      return;
    }
    const target = image.parentElement || image;
    const observer = new IntersectionObserver(function(entries) {
      if (!entries.some(function(entry) { return entry.isIntersecting; })) return;
      observer.disconnect();
      photoObservers = photoObservers.filter(function(item) { return item !== observer; });
      loadPrivatePhoto(image, photoId, photoType);
    }, { rootMargin: "140px" });
    photoObservers.push(observer);
    observer.observe(target);
  }
  async function preparePhotoForStorage(file) {
    const maxStoredFileBytes = 1300000;
    const supportedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (file.size <= maxStoredFileBytes && supportedTypes.includes(String(file.type || "").toLowerCase())) {
      return file;
    }

    let source = null;
    let bitmap = null;
    let objectUrl = "";
    try {
      if (typeof createImageBitmap === "function") {
        bitmap = await createImageBitmap(file);
        source = bitmap;
      } else {
        objectUrl = URL.createObjectURL(file);
        source = await new Promise(function(resolve, reject) {
          const image = new Image();
          image.onload = function(){resolve(image);};
          image.onerror = function(){reject(new Error("Не удалось открыть изображение для уменьшения."));};
          image.src = objectUrl;
        });
      }

      const originalWidth = Number(source.width || source.naturalWidth || 0);
      const originalHeight = Number(source.height || source.naturalHeight || 0);
      if (!originalWidth || !originalHeight) throw new Error("Не удалось определить размер фотографии.");

      let maxDimension = 1600;
      const qualities = [0.84, 0.76, 0.68, 0.60, 0.52];
      for (let attempt = 0; attempt < 10; attempt++) {
        if (attempt > 0 && attempt % qualities.length === 0) maxDimension = Math.max(720, Math.round(maxDimension * 0.82));
        const scale = Math.min(1, maxDimension / Math.max(originalWidth, originalHeight));
        const width = Math.max(1, Math.round(originalWidth * scale));
        const height = Math.max(1, Math.round(originalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) throw new Error("Не удалось подготовить фотографию.");
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);
        context.drawImage(source, 0, 0, width, height);
        const quality = qualities[attempt % qualities.length];
        const blob = await new Promise(function(resolve) {
          canvas.toBlob(resolve, "image/jpeg", quality);
        });
        if (blob && blob.size <= maxStoredFileBytes) {
          return new File([blob], "photo-" + Date.now() + ".jpg", {
            type: "image/jpeg",
            lastModified: Date.now()
          });
        }
      }
      throw new Error("Не удалось уменьшить фотографию до нужного размера. Попробуй другое изображение.");
    } catch(error) {
      if (file.size <= maxStoredFileBytes && String(file.type || "").startsWith("image/")) return file;
      throw error;
    } finally {
      if (bitmap && typeof bitmap.close === "function") bitmap.close();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    }
  }

  async function api(path, options) {
    const opts = options || {};
    const headers = Object.assign({},opts.headers || {},authHeaders());
    if (opts.body && !(opts.body instanceof FormData)) headers["Content-Type"] = "application/json";
    const response = await fetch(path,Object.assign({},opts,{headers:headers,credentials:"same-origin",cache:"no-store"}));
    let data = {};
    try { data = await response.json(); } catch(e) {}
    if (!response.ok) {
      const error = new Error(data.error || "Не удалось загрузить данные.");
      error.status = response.status;
      if (response.status === 401 && path !== "/api/login") {
        sessionToken = "";
        try { localStorage.removeItem("pretty-dogs-session"); } catch(e) {}
      }
      throw error;
    }
    return data;
  }
  function renderLogin(message) {
    currentScreen = "login";
    document.body.classList.add("logged-out");
    setHead("Войти в Pretty Dogs","Личное рабочее пространство грумера");
    content.innerHTML =
      '<section class="hero auth-card">' +
        '<div class="auth-logo">PD</div>' +
        '<div class="eyebrow">PRIVATE GROOMER SPACE</div>' +
        '<h2 style="font-size:26px;line-height:1.12;letter-spacing:-.05em;margin-top:12px">Всё для твоей работы.</h2>' +
        '<p class="auth-copy">Расписание, карточки питомцев, история визитов и заработок — в одном спокойном пространстве.</p>' +
        '<form id="login-form">' +
          '<label class="auth-field"><span>ПАРОЛЬ ДОСТУПА</span><input type="password" name="password" autocomplete="current-password" placeholder="Введи пароль" required></label>' +
          '<div class="auth-error" id="login-error">' + esc(message || "") + '</div>' +
          '<button class="btn full" type="submit" id="login-submit">Открыть приложение</button>' +
        '</form>' +
      '</section>';
    const alertBox = document.getElementById("login-error");
    if (message) alertBox.style.display = "block";
    document.getElementById("login-form").addEventListener("submit",async function(event) {
      event.preventDefault();
      const form = event.currentTarget;
      const pass = form.elements.password.value;
      const submit = document.getElementById("login-submit");
      const alert = document.getElementById("login-error");
      submit.disabled = true;
      submit.textContent = "Проверяю…";
      alert.style.display = "none";
      try {
        const result = await api("/api/login",{method:"POST",body:JSON.stringify({password:pass})});
        sessionToken = result.token;
        try { localStorage.setItem("pretty-dogs-session", sessionToken); } catch(e) {}
        document.body.classList.remove("logged-out");
        await navigate("today");
      } catch(error) {
        alert.textContent = error.message || "Не удалось войти.";
        alert.style.display = "block";
        submit.disabled = false;
        submit.textContent = "Открыть приложение";
      }
    });
  }
  function showError(error) {
    if (error && error.status === 401) {
      renderLogin("Сеанс истёк. Введи пароль ещё раз.");
      return;
    }
    content.innerHTML = '<div class="notice"><strong>Не удалось открыть приложение</strong><p>' + esc(error && error.message ? error.message : "Попробуй открыть его ещё раз.") + '</p></div>';
  }
  function statusText(status) {
    return ({scheduled:"Запланирован",waiting:"Ожидаем",in_progress:"В работе",completed:"Завершён",cancelled:"Отменён",no_show:"Не пришёл",rescheduled:"Перенесён",skipped:"Пропущен"})[status] || status || "—";
  }
  function appointmentStatusActionsHtml(item) {
    if (!["scheduled","waiting"].includes(item.status)) return "";
    const id = Number(item.id);
    const today = moscowISODate();
    const currentTime = new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date());
    const canMarkNoShow = item.appointment_date < today || (item.appointment_date === today && String(item.appointment_time || "00:00") <= currentTime);
    return '<button type="button" class="inlineaction" data-appointment-status="cancelled" data-appointment-id="' + id + '">Отменить</button>' +
      (canMarkNoShow ? '<button type="button" class="inlineaction" data-appointment-status="no_show" data-appointment-id="' + id + '">Не пришёл</button>' : '');
  }
  function visitBeforeUploadHtml(item) {
    if (!["scheduled","waiting","in_progress"].includes(item.status)) return "";
    return '<label class="inlineaction filelabel">Фото до<input type="file" accept="image/*" data-visit-photo-upload="before" data-appointment-id="' + Number(item.id) + '" /></label>';
  }
  function bindAppointmentStatusButtons(container, afterSave) {
    container.querySelectorAll("[data-appointment-status]").forEach(function(button) {
      button.addEventListener("click", async function() {
        const nextStatus = button.dataset.appointmentStatus;
        const isNoShow = nextStatus === "no_show";
        const message = isNoShow
          ? "Отметить неявку? Запись останется в истории, заработок не начисляется."
          : "Отменить запись? Она останется в истории, заработок не начисляется.";
        if (!window.confirm(message)) return;
        button.disabled = true;
        try {
          await api("/api/appointments/" + Number(button.dataset.appointmentId) + "/status", {
            method:"POST", body:JSON.stringify({status:nextStatus})
          });
          await afterSave();
        } catch(error) {
          showError(error);
          button.disabled = false;
        }
      });
    });
  }
  function visitPhotoSectionHtml(item) {
    const photos = item.photos || [];
    const before = photos.filter(function(photo){return photo.photo_type === "before";});
    const after = photos.filter(function(photo){return photo.photo_type === "after";});
    const canUploadBefore = !["cancelled","no_show"].includes(item.status);
    const canUploadAfter = item.status === "completed";
    if (!photos.length && !canUploadBefore && !canUploadAfter) return "";
    function tiles(items, label) {
      return items.length
        ? '<div class="history-photos">' + items.map(function(photo) {
            return '<div class="photo-tile history-photo"><img alt="Фото ' + label + '" loading="lazy" data-visit-photo="' + Number(photo.id) + '" src=""></div>';
          }).join("") + '</div>'
        : '';
    }
    const totalPhotos = before.length + after.length;
    return '<details class="history-photo-details"><summary>Фото' + (totalPhotos ? ' · ' + totalPhotos : '') + '</summary>' +
      '<div class="history-photo-section">' +
        '<div class="history-photo-row"><span>До</span>' +
          (canUploadBefore ? '<label class="inlineaction filelabel">＋ Добавить<input type="file" accept="image/*" data-visit-photo-upload="before" data-appointment-id="' + Number(item.id) + '" /></label>' : '') +
        '</div>' + tiles(before,"до стрижки") +
        '<div class="history-photo-row"><span>После</span>' +
          (canUploadAfter ? '<label class="inlineaction filelabel">＋ Добавить<input type="file" accept="image/*" data-visit-photo-upload="after" data-appointment-id="' + Number(item.id) + '" /></label>' : '') +
        '</div>' + tiles(after,"после стрижки") +
      '</div></details>';
  }
  function bindVisitPhotoUpload(container, afterSave) {
    container.querySelectorAll("[data-visit-photo-upload]").forEach(function(input) {
      input.addEventListener("change", async function() {
        const imageFile = input.files && input.files[0];
        if (!imageFile) return;
        if (!String(imageFile.type || "").startsWith("image/")) { showError(new Error("Выбери изображение.")); return; }
        if (imageFile.size > 10 * 1024 * 1024) { showError(new Error("Размер фотографии должен быть не больше 10 МБ.")); return; }
        input.disabled = true;
        try {
          const formData = new FormData();
          const preparedPhoto = await preparePhotoForStorage(imageFile);
          formData.append("photo", preparedPhoto, preparedPhoto.name);
          const type = input.dataset.visitPhotoUpload;
          await api("/api/appointments/" + Number(input.dataset.appointmentId) + "/" + type + "-photos", { method:"POST", body:formData });
          await afterSave();
        } catch(error) { showError(error); input.disabled = false; }
      });
    });
  }
  function bindStartTimeEditorButtons(container, afterSave) {
    container.querySelectorAll("[data-edit-start-time]").forEach(function(button) {
      button.addEventListener("click", function() {
        const appointmentId = Number(button.dataset.editStartTime);
        const slot = container.querySelector('[data-start-time-editor-slot="' + appointmentId + '"]');
        if (!slot) return;

        if (slot.dataset.open === "1") {
          slot.innerHTML = "";
          slot.dataset.open = "";
          return;
        }

        const isPending = ["scheduled", "waiting"].includes(button.dataset.visitStatus);
        const fieldLabel = isPending ? "ВРЕМЯ ЗАПИСИ" : "ФАКТИЧЕСКОЕ ВРЕМЯ НАЧАЛА";
        const helperText = isPending
          ? "Изменится запланированное время визита."
          : "Исправь фактическое время, когда визит действительно начался.";
        slot.dataset.open = "1";
        const currentTime = String(button.dataset.currentStartTime || "").slice(0, 5);
        slot.innerHTML =
          '<form class="appointment-form start-time-editor-form" style="padding:12px;margin:10px 0">' +
            '<div class="smallmuted" style="margin-bottom:9px">' + helperText + '</div>' +
            '<label class="field"><span>' + fieldLabel + '</span><input name="startTime" type="time" value="' + esc(currentTime) + '" required></label>' +
            '<div class="appointment-form-error" style="display:none"></div>' +
            '<div class="appointment-form-actions" style="margin-top:10px">' +
              '<button type="submit" class="btn">Сохранить</button>' +
              '<button type="button" class="btn secondary" data-start-time-cancel>Отмена</button>' +
            '</div>' +
          '</form>';

        const form = slot.querySelector("form");
        const input = form.elements.startTime;
        const saveButton = form.querySelector('button[type="submit"]');
        const cancelButton = form.querySelector("[data-start-time-cancel]");
        const errorBox = form.querySelector(".appointment-form-error");

        cancelButton.addEventListener("click", function() {
          slot.innerHTML = "";
          slot.dataset.open = "";
        });

        form.addEventListener("submit", async function(event) {
          event.preventDefault();
          const startTime = String(input.value || "").trim();
          if (!startTime) {
            errorBox.textContent = "Укажи время начала визита.";
            errorBox.style.display = "block";
            return;
          }

          saveButton.disabled = true;
          saveButton.textContent = "Сохраняю…";
          errorBox.style.display = "none";

          try {
            await api("/api/visits/" + appointmentId + "/start-time", {
              method: "PUT",
              body: JSON.stringify({ startTime: startTime })
            });
            await afterSave();
          } catch(error) {
            errorBox.textContent = error.message || "Не удалось сохранить время начала.";
            errorBox.style.display = "block";
            saveButton.disabled = false;
            saveButton.textContent = "Сохранить";
          }
        });

        input.focus();
      });
    });
  }

  function bindEndTimeEditorButtons(container, afterSave) {
    container.querySelectorAll("[data-edit-end-time]").forEach(function(button) {
      button.addEventListener("click", function() {
        const appointmentId = Number(button.dataset.editEndTime);
        const slot = container.querySelector('[data-end-time-editor-slot="' + appointmentId + '"]');
        if (!slot) return;

        if (slot.dataset.open === "1") {
          slot.innerHTML = "";
          slot.dataset.open = "";
          return;
        }

        slot.dataset.open = "1";
        const currentTime = String(button.dataset.currentEndTime || "").slice(0, 5);
        slot.innerHTML =
          '<form class="appointment-form end-time-editor-form" style="padding:12px;margin:10px 0">' +
            '<div class="smallmuted" style="margin-bottom:9px">Исправь фактическое время окончания визита.</div>' +
            '<label class="field"><span>ФАКТИЧЕСКОЕ ВРЕМЯ ОКОНЧАНИЯ</span><input name="endTime" type="time" value="' + esc(currentTime) + '" required></label>' +
            '<div class="appointment-form-error" style="display:none"></div>' +
            '<div class="appointment-form-actions" style="margin-top:10px">' +
              '<button type="submit" class="btn">Сохранить</button>' +
              '<button type="button" class="btn secondary" data-end-time-cancel>Отмена</button>' +
            '</div>' +
          '</form>';

        const form = slot.querySelector("form");
        const input = form.elements.endTime;
        const saveButton = form.querySelector('button[type="submit"]');
        const cancelButton = form.querySelector("[data-end-time-cancel]");
        const errorBox = form.querySelector(".appointment-form-error");

        cancelButton.addEventListener("click", function() {
          slot.innerHTML = "";
          slot.dataset.open = "";
        });

        form.addEventListener("submit", async function(event) {
          event.preventDefault();
          const endTime = String(input.value || "").trim();
          if (!endTime) {
            errorBox.textContent = "Укажи время окончания визита.";
            errorBox.style.display = "block";
            return;
          }

          saveButton.disabled = true;
          saveButton.textContent = "Сохраняю…";
          errorBox.style.display = "none";

          try {
            await api("/api/visits/" + appointmentId + "/end-time", {
              method: "PUT",
              body: JSON.stringify({ endTime: endTime })
            });
            await afterSave();
          } catch(error) {
            errorBox.textContent = error.message || "Не удалось сохранить время окончания.";
            errorBox.style.display = "block";
            saveButton.disabled = false;
            saveButton.textContent = "Сохранить";
          }
        });

        input.focus();
      });
    });
  }

  function rowForVisit(item) {
    const petBreedLabel = [item.breed, item.breed_variant && String(item.breed || "").toLocaleLowerCase("ru-RU").indexOf(String(item.breed_variant).toLocaleLowerCase("ru-RU")) < 0 ? item.breed_variant : ""].filter(Boolean).join(" · ");
    const petLabel = item.name + (petBreedLabel ? " · " + petBreedLabel : "");
    const id = Number(item.id);
    const isPending = item.status === "scheduled" || item.status === "waiting";
    const displayedTime = isPending
      ? item.appointment_time
      : (item.actual_start_time || item.appointment_time);
    let action = "";
    let editTimeAction = "";
    let editEndTimeAction = "";

    if (isPending) {
      action = '<button class="inlineaction primary-action" data-start-visit="' + id + '">▶ Начать визит</button>';
      editTimeAction = '<button type="button" class="inlineaction" data-edit-start-time="' + id + '" data-current-start-time="' + esc(item.appointment_time || "") + '" data-visit-status="' + esc(item.status) + '">Изменить время записи</button>';
    } else if (item.status === "in_progress") {
      action = '<button class="inlineaction primary-action" data-finish-visit="' + id + '" data-dog-id="' + Number(item.dog_id) + '" data-pet-name="' + esc(item.name) + '">Завершить и внести услуги</button>';
      editTimeAction = '<button type="button" class="inlineaction" data-edit-start-time="' + id + '" data-current-start-time="' + esc(item.actual_start_time || item.appointment_time || "") + '" data-visit-status="' + esc(item.status) + '">Изменить время начала</button>';
    } else if (item.status === "completed") {
      editTimeAction = '<button type="button" class="inlineaction" data-edit-start-time="' + id + '" data-current-start-time="' + esc(item.actual_start_time || item.appointment_time || "") + '" data-visit-status="' + esc(item.status) + '">Изменить время начала</button>';
      editEndTimeAction = '<button type="button" class="inlineaction" data-edit-end-time="' + id + '" data-current-end-time="' + esc(item.actual_end_time || "") + '">Изменить время окончания</button>';
    }

    return '<div class="item"><div class="time">' + esc(displayedTime || "—") + '</div><div class="itembody">' +
      '<button type="button" class="visit-record-trigger" data-toggle-visit-detail="' + id + '" aria-expanded="false">' +
        '<span class="itemtitle">' + esc(petLabel) + '</span>' +
        '<span class="itemmeta">' + esc(statusText(item.status)) + (item.actual_duration_minutes ? " · " + esc(formatDuration(item.actual_duration_minutes)) : "") + '</span>' +
        '<span class="visit-record-hint">Открыть запись · услуги ↓</span>' +
      '</button>' + action + editTimeAction + editEndTimeAction +
      (editTimeAction ? '<div data-start-time-editor-slot="' + id + '"></div>' : '') +
      (editEndTimeAction ? '<div data-end-time-editor-slot="' + id + '"></div>' : '') +
      appointmentStatusActionsHtml(item) +
      visitBeforeUploadHtml(item) +
      '<div class="visit-detail-panel" id="visit-detail-' + id + '" hidden></div>' +
    '</div></div>';
  }
  function formatDuration(value) {
    const n = Math.max(0,Number(value || 0));
    const h = Math.floor(n/60), m = n%60;
    if (h && m) return h + " ч " + m + " мин";
    if (h) return h + " ч";
    return m + " мин";
  }
  function visitDetailsHtml(item) {
    const raw = String(item.procedures || "").trim();
    const entries = raw ? raw.split(/;\s*|\n+/).map(function(value){ return value.trim(); }).filter(Boolean) : [];
    const parsed = entries.map(function(entry) {
      const match = entry.match(/^(.+?):\s*(-?\d+(?:[.,]\d{1,2})?)\s*(?:₽|руб(?:лей|ля)?\.?)?$/i);
      return {
        label: match ? match[1].trim() : entry,
        amount: match ? Number(match[2].replace(",", ".")) : null
      };
    });
    const servicesHtml = parsed.map(function(service) {
      return '<div class="visit-service-line"><span>' + esc(service.label) + '</span>' +
        (service.amount === null ? '<span>—</span>' : '<strong>' + money(service.amount) + '</strong>') +
      '</div>';
    }).join("");
    const inferredTotal = parsed.reduce(function(sum, service){ return sum + (service.amount === null ? 0 : service.amount); },0);
    const serviceTotal = Number(item.services_total || 0) || inferredTotal;
    const earned = Number(item.earned || 0);
    const duration = Number(item.actual_duration_minutes || 0);
    const timeDetails = [];
    if (item.appointment_date) timeDetails.push("Дата · " + dateText(item.appointment_date));
    const startTime = item.actual_start_time || item.appointment_time;
    if (startTime) timeDetails.push("Начало · " + startTime);
    if (item.actual_end_time) timeDetails.push("Окончание · " + item.actual_end_time);
    return '<div class="visit-detail-panel-inner">' +
      '<div class="visit-detail-heading">Что сделали</div>' +
      (servicesHtml || '<div class="visit-detail-empty">Услуги ещё не внесены.</div>') +
      (duration ? '<div class="visit-detail-meta">Фактическая длительность · ' + esc(formatDuration(duration)) + '</div>' : '') +
      (timeDetails.length ? '<div class="visit-detail-meta">' + timeDetails.map(esc).join(' · ') + '</div>' : '') +
      ((serviceTotal > 0 || earned > 0)
        ? '<div class="visit-detail-total"><span>Стоимость услуг</span><strong>' + money(serviceTotal) + '</strong></div>' +
          (earned > 0 ? '<div class="visit-detail-total"><span>Твой заработок</span><strong>' + money(earned) + '</strong></div>' : '')
        : '') +
    '</div>';
  }
  async function openVisitFinishForm(appointmentId, dogId, petName, panel, afterSave) {
    if (!panel) return;
    panel.innerHTML = '<div class="loading">Загружаю услуги и цены по прайсу…</div>';
    try {
      const results = await Promise.all([
        api("/api/service-options?dogId=" + Number(dogId)),
        api("/api/service-templates")
      ]);
      const catalog = results[0];
      let serviceTemplates = results[1].templates || [];
      if (catalog.requiresVariant) {
        panel.innerHTML =
          '<section class="service-picker">' +
            '<div class="eyebrow">УТОЧНЕНИЕ КАРТОЧКИ</div>' +
            '<h2 style="margin:8px 0">Укажи ' + esc(catalog.variantLabel || "размер / разновидность") + '</h2>' +
            '<p class="smallmuted">Это выбирается один раз в карточке питомца. После сохранения приложение будет подбирать правильный прайс автоматически.</p>' +
            '<button class="btn full" type="button" id="finish-edit-pet">Открыть карточку питомца</button>' +
          '</section>';
        panel.querySelector("#finish-edit-pet").addEventListener("click",function(){renderPet(Number(dogId)).catch(showError);});
        return;
      }

      const baseServices = catalog.baseServices || [];
      const addOns = catalog.additionalServices || [];
      const allServices = baseServices.concat(addOns);
      function priceLabel(service) {
        if (service.priceRange && Number(service.priceRange.max) >= Number(service.priceRange.min)) {
          return money(service.priceRange.min) + "–" + money(service.priceRange.max);
        }
        if (service.editable && Number(service.price || 0) <= 0) return "Цена вручную";
        return money(service.price);
      }
      function renderChoice(service, isBase) {
        const id = String(service.id);
        const choiceInput = '<input type="' + (isBase ? "radio" : "checkbox") + '" ' +
          (isBase ? 'name="finish-base-service" data-finish-base="' + esc(id) + '"' : 'data-finish-addon="' + esc(id) + '"') +
          ' value="' + esc(id) + '">';
        const sizeChoices = service.sizeChoices || [];
        const sizeSelector = sizeChoices.length
          ? '<label><span>Размер услуги</span><select data-finish-size="' + esc(id) + '">' +
              sizeChoices.map(function(choice) {
                return '<option value="' + esc(choice.value) + '"' + (choice.value === service.defaultSize ? " selected" : "") + '>' + esc(choice.label) + ' · ' + money(choice.price) + '</option>';
              }).join("") +
            '</select></label>'
          : '';
        const rawInputValue = service.sizeChoices
          ? Number((sizeChoices.find(function(choice){return choice.value === service.defaultSize;}) || sizeChoices[0]).price)
          : Number(service.price || 0);
        const inputValue = service.editable && rawInputValue <= 0 ? "" : rawInputValue;
        return '<div class="service-choice" data-finish-service-card="' + esc(id) + '">' +
          choiceInput +
          '<div class="service-choice-body">' +
            '<div class="service-choice-top"><span class="service-choice-name">' + esc(service.label) + '</span><span class="service-choice-price-label">' + priceLabel(service) + '</span></div>' +
            (service.note ? '<div class="service-choice-note">' + esc(service.note) + '</div>' : '') +
            (service.minutes ? '<div class="service-choice-note">' + Number(service.minutes) + ' мин</div>' : '') +
            '<div class="service-choice-controls ' + (sizeSelector ? '' : 'single') + '">' +
              sizeSelector +
              '<label><span>Цена, ₽</span><input type="number" min="0" max="100000" step="0.01" placeholder="' + (inputValue === "" ? "Укажи цену (можно 0)" : "") + '" value="' + inputValue + '" data-finish-price="' + esc(id) + '"></label>' +
            '</div>' +
          '</div>' +
        '</div>';
      }
      panel.innerHTML =
        '<section class="service-picker">' +
          '<div class="eyebrow">ЗАВЕРШЕНИЕ ВИЗИТА</div>' +
          '<h2 style="margin:8px 0 5px">' + esc(petName) + '</h2>' +
          '<div class="smallmuted">Выбери основную услугу и дополнительные. Цены можно изменить.</div>' +
          '<details class="service-template-box">' +
            '<summary>Мои наборы услуг</summary>' +
            '<div class="service-choice-controls" style="grid-template-columns:minmax(0,1fr) auto auto">' +
              '<label><span>Выбрать набор</span><select data-service-template-select>' +
                '<option value="">' + (serviceTemplates.length ? 'Выбери сохранённый набор' : 'Пока нет наборов') + '</option>' +
                serviceTemplates.map(function(item){return '<option value="' + Number(item.id) + '">' + esc(item.name) + '</option>';}).join("") +
              '</select></label>' +
              '<button type="button" class="inlineaction" data-apply-service-template ' + (serviceTemplates.length ? "" : "disabled") + '>Применить</button>' +
              '<button type="button" class="inlineaction" data-delete-service-template ' + (serviceTemplates.length ? "" : "disabled") + '>Удалить</button>' +
            '</div>' +
            '<div class="service-choice-controls" style="grid-template-columns:minmax(0,1fr) auto;margin-top:9px">' +
              '<label><span>Сохранить выбранные услуги как набор</span><input type="text" maxlength="60" data-new-service-template-name placeholder="Например, Гигиена + когти"></label>' +
              '<button type="button" class="inlineaction" data-save-service-template>Сохранить</button>' +
            '</div>' +
          '</details>' +
          '<div class="service-picker-heading">Основная услуга</div>' +
          '<div class="service-choice-list">' + baseServices.map(function(service){return renderChoice(service,true);}).join("") + '</div>' +
          '<div class="service-picker-heading">Дополнительные услуги</div>' +
          '<div class="service-choice-list">' + addOns.map(function(service){return renderChoice(service,false);}).join("") + '</div>' +
          '<label class="field" style="display:block;margin:14px 0"><span>ФАКТИЧЕСКОЕ ВРЕМЯ ЗАВЕРШЕНИЯ</span><input type="time" data-finish-end-time value="' + new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date()) + '" required></label>' +
          '<div class="service-total-box">' +
            '<div><div class="service-total-label">Итоговая сумма визита, ₽</div><div class="service-total-help">Сначала сумма складывается из выбранного. Её можно скорректировать вручную до подтверждения.</div></div>' +
            '<input type="number" min="0" max="100000" step="0.01" value="0" data-finish-total>' +
          '</div>' +
          '<div class="service-commission-preview" data-finish-commission>Выбери услуги, чтобы рассчитать итог и процент.</div>' +
          '<button type="button" class="inlineaction" data-finish-reset-total>Пересчитать сумму по выбранным услугам</button>' +
          '<div class="appointment-form-error" data-finish-error></div>' +
          '<button type="button" class="btn full" data-finish-review>Проверить сумму</button>' +
          '<button type="button" class="btn secondary full" data-finish-cancel>Отмена</button>' +
          '<div class="service-confirm-box" data-finish-confirm hidden></div>' +
        '</section>';

      const totalInput = panel.querySelector("[data-finish-total]");
      const commissionBox = panel.querySelector("[data-finish-commission]");
      const errorBox = panel.querySelector("[data-finish-error]");
      const confirmBox = panel.querySelector("[data-finish-confirm]");
      let manualTotal = false;
      let pendingReview = false;

      function getSelections() {
        const selected = [];
        const baseInput = panel.querySelector("[data-finish-base]:checked");
        if (baseInput) selected.push(baseInput.dataset.finishBase);
        panel.querySelectorAll("[data-finish-addon]:checked").forEach(function(input){selected.push(input.dataset.finishAddon);});
        return selected.map(function(id) {
          const service = allServices.find(function(item){return item.id === id;});
          const priceInput = panel.querySelector('[data-finish-price="' + id + '"]');
          const sizeInput = panel.querySelector('[data-finish-size="' + id + '"]');
          return {
            id,
            label: service ? service.label : id,
            amount: priceInput ? Number(priceInput.value) : Number(service && service.price || 0),
            size: sizeInput ? sizeInput.value : null,
            rate: Number(service && service.rate || 35),
            service
          };
        });
      }
      function estimatedEarned(services, total) {
        const selectedSum = services.reduce(function(sum, service){return sum + (Number.isFinite(service.amount) ? service.amount : 0);},0);
        const correction = total - selectedSum;
        const selectedEarned = services.reduce(function(sum, service) {
          const amount = Number.isFinite(service.amount) ? service.amount : 0;
          // Inside a booked visit every selected service uses the catalog rate (normally 35%).
          // 100% rates apply only to standalone services added without a visit.
          const rate = Number(service.rate || 35);
          return sum + Math.round(amount * rate) / 100;
        },0);
        return Math.round((selectedEarned + Math.round(correction * 35) / 100) * 100) / 100;
      }
      function renderConfirmation(services) {
        const finalTotal = Number(totalInput.value);
        const lines = services.map(function(service) {
          let label = service.label;
          if (service.size && service.service && service.service.sizeChoices) {
            const choice = service.service.sizeChoices.find(function(option){return option.value === service.size;});
            if (choice) label += " · " + choice.label.toLowerCase();
          }
          return '<div class="service-confirm-line"><span>' + esc(label) + '</span><strong>' + money(service.amount) + '</strong></div>';
        }).join("");
        const earned = estimatedEarned(services, finalTotal);
        confirmBox.innerHTML =
          '<div class="service-confirm-title">Проверь перед подтверждением</div>' +
          lines +
          '<div class="service-confirm-total"><span>Итоговая сумма</span><strong>' + money(finalTotal) + '</strong></div>' +
          '<div class="service-confirm-earned">Твой заработок после подтверждения: ' + money(earned) + '</div>' +
          '<button type="button" class="btn full" data-finish-confirm-submit>Подтвердить сумму и завершить визит</button>' +
          '<button type="button" class="btn secondary full" data-finish-confirm-back>Назад, изменить услуги</button>';
        confirmBox.hidden = false;
        confirmBox.querySelector("[data-finish-confirm-back]").addEventListener("click",function() {
          pendingReview = false;
          confirmBox.hidden = true;
        });
        confirmBox.querySelector("[data-finish-confirm-submit]").addEventListener("click",async function() {
          const button = confirmBox.querySelector("[data-finish-confirm-submit]");
          const currentServices = getSelections();
          const currentTotal = Number(totalInput.value);
          const primaryServiceCount = currentServices.filter(function(service){return service.id.startsWith("groom:");}).length;
          if (primaryServiceCount !== 1) {
            errorBox.textContent = "Выбери ровно одну основную услугу.";
            errorBox.style.display = "block";
            return;
          }
          if (new Set(currentServices.map(function(service){return service.id;})).size !== currentServices.length) {
            errorBox.textContent = "Одна и та же услуга выбрана несколько раз.";
            errorBox.style.display = "block";
            return;
          }
          if (currentServices.some(function(service){return !Number.isFinite(service.amount) || service.amount < 0 || service.amount > 100000;})) {
            errorBox.textContent = "Укажи цену от 0 до 100 000 ₽ для каждой выбранной услуги.";
            errorBox.style.display = "block";
            return;
          }
          if (!Number.isFinite(currentTotal) || currentTotal < 0 || currentTotal > 100000) {
            errorBox.textContent = "Укажи корректную итоговую сумму.";
            errorBox.style.display = "block";
            return;
          }
          button.disabled = true;
          button.textContent = "Сохраняю визит…";
          try {
            const result = await api("/api/visits/" + Number(appointmentId) + "/finish", {
              method:"POST",
              body:JSON.stringify({
                selectedServices:currentServices.map(function(service) {
                  return {id:service.id,amount:service.amount,size:service.size};
                }),
                finalTotal:currentTotal,
                actualEndTime:panel.querySelector("[data-finish-end-time]").value
              })
            });
            panel.innerHTML =
              '<section class="service-picker">' +
                '<div class="eyebrow">ВИЗИТ ЗАВЕРШЁН</div>' +
                '<h2 style="margin:8px 0">Готово ✓</h2>' +
                '<div class="service-confirm-total"><span>Итоговая сумма</span><strong>' + money(result.finalTotal) + '</strong></div>' +
                '<div class="service-confirm-earned">Твой заработок: ' + money(result.earned) + '</div>' +
              '</section>';
            if (typeof afterSave === "function") await afterSave();
          } catch(error) {
            button.disabled = false;
            button.textContent = "Подтвердить сумму и завершить визит";
            errorBox.textContent = error.message || "Не удалось сохранить визит.";
            errorBox.style.display = "block";
          }
        });
      }
      function updateTotals() {
        const selections = getSelections();
        const sum = Math.round(selections.reduce(function(total, service){return total + (Number.isFinite(service.amount) && service.amount >= 0 ? service.amount : 0);},0) * 100) / 100;
        if (!manualTotal) totalInput.value = sum;
        const total = Number(totalInput.value);
        if (Number.isFinite(total) && total >= 0) {
          commissionBox.textContent = selections.length
            ? "Предварительный заработок: " + money(estimatedEarned(selections, total)) + " · процент зафиксируется после подтверждения."
            : "Выбери услуги, чтобы рассчитать итог и процент.";
        } else {
          commissionBox.textContent = "Проверь итоговую сумму.";
        }
        if (pendingReview) renderConfirmation(selections);
      }
      const templateSelect = panel.querySelector("[data-service-template-select]");
      const applyTemplateButton = panel.querySelector("[data-apply-service-template]");
      const deleteTemplateButton = panel.querySelector("[data-delete-service-template]");
      const saveTemplateButton = panel.querySelector("[data-save-service-template]");
      const templateNameInput = panel.querySelector("[data-new-service-template-name]");
      function refreshTemplateSelect(selectedId) {
        templateSelect.innerHTML = '<option value="">' + (serviceTemplates.length ? "Выбери сохранённый набор" : "Пока нет наборов") + '</option>' +
          serviceTemplates.map(function(item){return '<option value="' + Number(item.id) + '">' + esc(item.name) + '</option>';}).join("");
        templateSelect.value = selectedId ? String(selectedId) : "";
        applyTemplateButton.disabled = !serviceTemplates.length;
        deleteTemplateButton.disabled = !serviceTemplates.length;
      }
      applyTemplateButton.addEventListener("click",function() {
        const template = serviceTemplates.find(function(item){return Number(item.id) === Number(templateSelect.value);});
        if (!template) { errorBox.textContent = "Сначала выбери набор услуг."; errorBox.style.display = "block"; return; }
        const saved = Array.isArray(template.services) ? template.services : [];
        const savedIds = saved.map(function(item){return String(item.id || "");});
        panel.querySelectorAll("[data-finish-base]").forEach(function(input){input.checked = savedIds.includes(input.dataset.finishBase);});
        panel.querySelectorAll("[data-finish-addon]").forEach(function(input){input.checked = savedIds.includes(input.dataset.finishAddon);});
        saved.forEach(function(savedService) {
          const service = allServices.find(function(item){return item.id === savedService.id;});
          if (!service) return;
          const sizeInput = panel.querySelector('[data-finish-size="' + savedService.id + '"]');
          const priceInput = panel.querySelector('[data-finish-price="' + savedService.id + '"]');
          if (sizeInput && savedService.size) {
            sizeInput.value = savedService.size;
            const choice = (service.sizeChoices || []).find(function(item){return item.value === savedService.size;});
            if (choice && priceInput) priceInput.value = choice.price;
          }
        });
        manualTotal = false;
        updateTotals();
        errorBox.style.display = "none";
      });
      saveTemplateButton.addEventListener("click",async function() {
        const name = String(templateNameInput.value || "").trim();
        const selections = getSelections();
        if (!name) { errorBox.textContent = "Укажи название набора."; errorBox.style.display = "block"; templateNameInput.focus(); return; }
        if (selections.filter(function(item){return item.id.startsWith("groom:");}).length !== 1) { errorBox.textContent = "Выбери одну основную услугу и дополнительные услуги."; errorBox.style.display = "block"; return; }
        saveTemplateButton.disabled = true;
        saveTemplateButton.textContent = "Сохраняю…";
        try {
          const result = await api("/api/service-templates",{method:"POST",body:JSON.stringify({name,services:selections.map(function(item){return {id:item.id,size:item.size};})})});
          const savedTemplate = result.template;
          const existingIndex = serviceTemplates.findIndex(function(item){return Number(item.id) === Number(savedTemplate.id);});
          if (existingIndex >= 0) serviceTemplates[existingIndex] = savedTemplate;
          else serviceTemplates.push(savedTemplate);
          refreshTemplateSelect(savedTemplate.id);
          templateNameInput.value = "";
          errorBox.style.display = "none";
        } catch(error) { errorBox.textContent = error.message || "Не удалось сохранить набор."; errorBox.style.display = "block"; }
        finally { saveTemplateButton.disabled = false; saveTemplateButton.textContent = "Сохранить"; }
      });
      deleteTemplateButton.addEventListener("click",async function() {
        const template = serviceTemplates.find(function(item){return Number(item.id) === Number(templateSelect.value);});
        if (!template) { errorBox.textContent = "Сначала выбери набор услуг."; errorBox.style.display = "block"; return; }
        if (!window.confirm("Удалить набор «" + template.name + "»?")) return;
        deleteTemplateButton.disabled = true;
        try {
          await api("/api/service-templates?id=" + Number(template.id),{method:"DELETE"});
          serviceTemplates = serviceTemplates.filter(function(item){return Number(item.id) !== Number(template.id);});
          refreshTemplateSelect("");
          errorBox.style.display = "none";
        } catch(error) { errorBox.textContent = error.message || "Не удалось удалить набор."; errorBox.style.display = "block"; deleteTemplateButton.disabled = false; }
      });
      panel.querySelectorAll("[data-finish-base],[data-finish-addon]").forEach(function(input) {
        input.addEventListener("change",updateTotals);
      });
      panel.querySelectorAll("[data-finish-price]").forEach(function(input) {
        input.addEventListener("input",updateTotals);
      });
      panel.querySelectorAll("[data-finish-size]").forEach(function(input) {
        input.addEventListener("change",function() {
          const id = input.dataset.finishSize;
          const service = allServices.find(function(item){return item.id === id;});
          const choice = service && (service.sizeChoices || []).find(function(option){return option.value === input.value;});
          const price = panel.querySelector('[data-finish-price="' + id + '"]');
          if (choice && price) price.value = choice.price;
          updateTotals();
        });
      });
      totalInput.addEventListener("input",function() {
        manualTotal = true;
        updateTotals();
      });
      panel.querySelector("[data-finish-reset-total]").addEventListener("click",function() {
        manualTotal = false;
        const services = getSelections();
        totalInput.value = Math.round(services.reduce(function(sum, service){return sum + (Number.isFinite(service.amount) ? service.amount : 0);},0) * 100) / 100;
        updateTotals();
      });
      panel.querySelector("[data-finish-review]").addEventListener("click",function() {
        errorBox.style.display = "none";
        const selections = getSelections();
        if (!selections.some(function(service){return service.id.startsWith("groom:");})) {
          errorBox.textContent = "Выбери одну основную услугу из прайса.";
          errorBox.style.display = "block";
          return;
        }
        if (selections.some(function(service){return !Number.isFinite(service.amount) || service.amount < 0 || service.amount > 100000;})) {
          errorBox.textContent = "Укажи цену от 0 до 100 000 ₽ для каждой выбранной услуги.";
          errorBox.style.display = "block";
          return;
        }
        const total = Number(totalInput.value);
        if (!Number.isFinite(total) || total <= 0 || total > 100000) {
          errorBox.textContent = "Укажи итоговую сумму больше нуля.";
          errorBox.style.display = "block";
          return;
        }
        pendingReview = true;
        renderConfirmation(selections);
      });
      panel.querySelector("[data-finish-cancel]").addEventListener("click",function(){panel.innerHTML="";});
      updateTotals();
      panel.scrollIntoView({behavior:"smooth",block:"start"});
    } catch(error) {
      panel.innerHTML = '<div class="notice">Не удалось загрузить прайс услуг. ' + esc(error.message || "Попробуй ещё раз.") + '</div>';
    }
  }

  async function renderToday() {
    currentScreen = "today";
    setHead("Главное","Очередь и заработок за сегодня");
    content.innerHTML = '<div class="loading">Загружаю данные…</div>';
    const data = await api("/api/dashboard");
    const counts = data.counts || {};
    const rows = data.queue || [];
    content.innerHTML =
      '<section class="hero dashboard-earnings"><div class="eyebrow">Заработок сегодня · ' + esc(data.dateDisplay) + '</div><div class="money">' + money(data.earnedToday) + '</div><div class="smallmuted">' + Number(data.earningsCount || 0) + ' услуг</div></section>' +
      '<div class="metricgrid">' +
        '<div class="metric"><div class="value">' + Number(counts.total || 0) + '</div><div class="label">Записей сегодня</div></div>' +
        '<div class="metric"><div class="value">' + Number(counts.inProgress || 0) + '</div><div class="label">В работе</div></div>' +
        '<div class="metric"><div class="value">' + Number(counts.completed || 0) + '</div><div class="label">Завершено</div></div>' +
      '</div>' +
      '<div class="sectionhead"><div><h2>Очередь на сегодня</h2></div></div>' +
      '<div class="dashboard-actions">' +
        '<button type="button" class="btn" id="add-appointment">＋ Добавить запись</button>' +
        '<button type="button" class="btn secondary" id="add-unscheduled-service">＋ Услуга без записи</button>' +
      '</div>' +
      '<details class="backup-tools"><summary>Резервная копия и восстановление</summary>' +
        '<div class="backup-tools-actions">' +
          '<button type="button" class="inlineaction" id="download-backup">↓ Скачать копию</button>' +
          '<label class="inlineaction filelabel">Выбрать файл для восстановления<input id="restore-backup-file" type="file" accept="application/json,.json"></label>' +
        '</div>' +
        '<div class="smallmuted">Восстановление объединяет данные: существующие записи с теми же ID обновятся, остальные сохранятся. Ничего не удаляется.</div>' +
        '<div id="restore-backup-preview"></div>' +
      '</details>' +
      (rows.length ? '<div class="list">' + rows.map(rowForVisit).join("") + '</div>' : '<div class="empty">На сегодня записей нет</div>') +
      '<div id="visit-action-panel"></div><div id="unscheduled-service-slot"></div><div id="appointment-editor-slot"></div>';

    content.querySelectorAll("[data-toggle-visit-detail]").forEach(function(button) {
      button.addEventListener("click",function() {
        const id = Number(button.dataset.toggleVisitDetail);
        const item = rows.find(function(row){ return Number(row.id) === id; });
        const panel = content.querySelector("#visit-detail-" + id);
        if (!item || !panel) return;
        const opening = panel.hidden;
        if (opening) panel.innerHTML = visitDetailsHtml(item);
        panel.hidden = !opening;
        button.setAttribute("aria-expanded",String(opening));
        const hint = button.querySelector(".visit-record-hint");
        if (hint) hint.textContent = opening ? "Скрыть подробности ↑" : "Открыть запись · услуги ↓";
      });
    });

    document.getElementById("add-appointment").addEventListener("click",function() {
      openAppointmentEditor(null, moscowISODate()).catch(showError);
    });

    function downloadBackupFile(backup, suffix) {
      const blob = new Blob([JSON.stringify(backup, null, 2)], {type:"application/json;charset=utf-8"});
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "pretty-dogs-backup-" + moscowISODate() + (suffix || "") + ".json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function(){URL.revokeObjectURL(url);}, 60000);
    }

    document.getElementById("download-backup").addEventListener("click",async function() {
      const button = document.getElementById("download-backup");
      button.disabled = true;
      button.textContent = "Готовлю копию…";
      try {
        const backup = await api("/api/backup");
        downloadBackupFile(backup, "");
        if (Number(backup.photoFilesUnavailable || 0) > 0) window.alert("Копия скачана. " + backup.photoFilesUnavailable + " старых фотографий не удалось вложить — их записи остались в архиве.");
      } catch(error) { showError(error); }
      finally { button.disabled = false; button.textContent = "↓ Скачать копию"; }
    });

    const restoreInput = document.getElementById("restore-backup-file");
    const restorePreview = document.getElementById("restore-backup-preview");
    let pendingRestoreBackup = null;
    restoreInput.addEventListener("change", async function() {
      pendingRestoreBackup = null;
      restorePreview.innerHTML = "";
      const file = restoreInput.files && restoreInput.files[0];
      if (!file) return;
      if (file.size > 45 * 1024 * 1024) {
        showError(new Error("Файл больше 45 МБ. Выбери меньшую резервную копию."));
        restoreInput.value = "";
        return;
      }
      try {
        const backup = JSON.parse(await file.text());
        if (backup.backupFormat !== "pretty-dogs-json-v1" || !backup.contents) {
          throw new Error("Это не резервная копия Pretty Dogs.");
        }
        const c = backup.contents;
        const count = key => Array.isArray(c[key]) ? c[key].length : 0;
        pendingRestoreBackup = backup;
        restorePreview.innerHTML =
          '<div class="backup-preview">' +
            '<strong>Копия от ' + esc(backup.createdAt || "даты нет") + '</strong>' +
            '<div class="smallmuted">Питомцев: ' + count("pets") +
            ' · записей: ' + count("appointments") +
            ' · начислений: ' + count("earnings") +
            ' · фото в файле: ' + count("photoFiles") + '</div>' +
            '<button type="button" class="inlineaction" id="restore-backup-confirm">Восстановить данные</button>' +
          '</div>';
        document.getElementById("restore-backup-confirm").addEventListener("click",async function() {
          if (!pendingRestoreBackup) return;
          const restoreButton = document.getElementById("restore-backup-confirm");
          const confirmed = window.confirm(
            "Перед восстановлением скачается страховочная копия текущих данных. Затем данные из выбранного файла будут добавлены или обновлены. Отсутствующие в файле записи не удаляются. Продолжить?"
          );
          if (!confirmed) return;
          restoreButton.disabled = true;
          restoreButton.textContent = "Создаю страховочную копию…";
          try {
            const safetyBackup = await api("/api/backup");
            downloadBackupFile(safetyBackup, "-before-restore");
            restoreButton.textContent = "Восстанавливаю…";
            const result = await api("/api/restore", {
              method: "POST",
              body: JSON.stringify(pendingRestoreBackup)
            });
            pendingRestoreBackup = null;
            window.alert(
              result.message +
              (Number(result.skippedPhotoRows || 0) ? "\nФотографий без файла пропущено: " + Number(result.skippedPhotoRows) : "") +
              "\nСтраховочная копия скачана."
            );
            restorePreview.innerHTML = "";
            restoreInput.value = "";
            await renderToday();
          } catch(error) {
            showError(error);
            restoreButton.disabled = false;
            restoreButton.textContent = "Повторить восстановление";
          }
        });
      } catch(error) {
        pendingRestoreBackup = null;
        restorePreview.innerHTML = '<div class="error">' + esc(error.message || "Не удалось прочитать копию.") + '</div>';
        restoreInput.value = "";
      }
    });
    document.getElementById("add-unscheduled-service").addEventListener("click",function() {
      openUnscheduledServiceForm().catch(showError);
    });

    content.querySelectorAll("[data-start-visit]").forEach(function(button) {
      button.addEventListener("click", async function() {
        button.disabled = true;
        button.textContent = "Запускаю…";
        try {
          await api("/api/visits/" + button.dataset.startVisit + "/start", {
            method: "POST",
            body: "{}"
          });
          await renderToday();
        } catch(error) {
          showError(error);
        }
      });
    });

    content.querySelectorAll("[data-finish-visit]").forEach(function(button) {
      button.addEventListener("click",function() {
        const panel = document.getElementById("visit-action-panel");
        openVisitFinishForm(
          Number(button.dataset.finishVisit),
          Number(button.dataset.dogId),
          button.dataset.petName || "Питомец",
          panel,
          function(){return renderToday();}
        ).catch(showError);
      });
    });
    bindStartTimeEditorButtons(content, function(){return renderToday();});
    bindEndTimeEditorButtons(content, function(){return renderToday();});
    bindAppointmentStatusButtons(content, function(){return renderToday();});
    bindVisitPhotoUpload(content, function(){return renderToday();});
  }
  async function openUnscheduledServiceForm() {
    const slot = document.getElementById("unscheduled-service-slot");
    if (!slot) return;
    slot.innerHTML =
      '<section class="appointment-form" style="margin:14px 0">' +
        '<div class="eyebrow">УСЛУГА БЕЗ ЗАПИСИ</div>' +
        '<h2 style="margin:8px 0 6px">Добавить услугу</h2>' +
        '<div class="smallmuted">Когти, чистка параанальных желез и чаевые — 100%. Остальные услуги — 35%.</div>' +
        '<form id="unscheduled-service-form" style="margin-top:12px">' +
          '<label class="field"><span>УСЛУГА</span><input name="description" maxlength="120" placeholder="Например, Когти" required></label>' +
          '<label class="field"><span>СТОИМОСТЬ УСЛУГИ, ₽</span><input name="amount" type="number" min="0" max="100000" step="0.01" inputmode="decimal" placeholder="Например, 0 — бесплатно" required></label>' +
          '<div class="appointment-form-error" id="unscheduled-service-error" style="display:none"></div>' +
          '<div class="appointment-form-actions" style="margin-top:12px">' +
            '<button type="submit" class="btn" id="unscheduled-service-save">Сохранить услугу</button>' +
            '<button type="button" class="btn secondary" id="unscheduled-service-cancel">Отмена</button>' +
          '</div>' +
        '</form>' +
      '</section>';
    const form = document.getElementById("unscheduled-service-form");
    const saveButton = document.getElementById("unscheduled-service-save");
    const errorBox = document.getElementById("unscheduled-service-error");
    document.getElementById("unscheduled-service-cancel").addEventListener("click",function() {
      slot.innerHTML = "";
    });
    form.addEventListener("submit",async function(event) {
      event.preventDefault();
      const description = String(form.elements.description.value || "").trim();
      const amount = Number(form.elements.amount.value);
      if (!description) {
        errorBox.textContent = "Укажи название услуги.";
        errorBox.style.display = "block";
        return;
      }
      if (!Number.isFinite(amount) || amount < 0 || amount > 100000) {
        errorBox.textContent = "Укажи стоимость от 0 до 100 000 ₽.";
        errorBox.style.display = "block";
        return;
      }
      saveButton.disabled = true;
      saveButton.textContent = "Сохраняю…";
      errorBox.style.display = "none";
      try {
        const saved = await api("/api/earnings/manual", {
          method:"POST",
          body:JSON.stringify({description, amount})
        });
        await renderToday();
        const resultSlot = document.getElementById("unscheduled-service-slot");
        if (resultSlot) {
          resultSlot.innerHTML =
            '<div class="notice" style="margin:14px 0"><strong>Услуга сохранена</strong><p style="margin:8px 0 0">' +
            esc(saved.description) + ' · ' + Number(saved.rate) + '% · твой заработок ' + money(saved.earned) +
            '</p></div>';
          resultSlot.scrollIntoView({behavior:"smooth",block:"center"});
        }
      } catch(error) {
        errorBox.textContent = error.message || "Не удалось сохранить услугу.";
        errorBox.style.display = "block";
        saveButton.disabled = false;
        saveButton.textContent = "Сохранить услугу";
      }
    });
    slot.scrollIntoView({behavior:"smooth",block:"start"});
  }

  async function openAppointmentEditor(appointment, defaultDate, selectedShift, preselectedPetId) {
    const slot = document.getElementById("appointment-editor-slot");
    if (!slot) return;
    slot.innerHTML = '<div class="loading">Загружаю питомцев…</div>';
    const petsData = await api("/api/pets");
    let pets = petsData.pets || [];
    const selectedExistingPetId = Number(appointment ? appointment.dog_id : preselectedPetId || 0);
    if (selectedExistingPetId && !pets.some(function(pet){return Number(pet.id) === selectedExistingPetId;})) {
      try {
        const selectedPetData = await api("/api/pets/" + selectedExistingPetId);
        if (selectedPetData.pet) pets.unshift(selectedPetData.pet);
      } catch(error) {
        if (appointment && appointment.name) {
          pets.unshift({
            id:selectedExistingPetId,
            name:appointment.name,
            breed:appointment.breed || "",
            breed_variant:appointment.breed_variant || "",
            species:appointment.species || "dog"
          });
        }
      }
    }
    const editing = !!appointment;
    const noCardAppointment = editing && Number(appointment.is_temporary || 0) === 1;
    const dateValue = appointment
      ? appointment.appointment_date
      : defaultDate || (currentScreen === "calendar" ? calendarSelectedDate : moscowISODate());
    const timeValue = appointment
      ? appointment.appointment_time
      : selectedShift ? selectedShift.start_time : "10:00";
    const noCardBreed = noCardAppointment ? String(appointment.breed || "") : "";
    const noCardName = noCardAppointment ? String(appointment.name || "") : "";
    const noCardBreedVariant = noCardAppointment ? String(appointment.breed_variant || "") : "";

    slot.innerHTML =
      '<section class="appointment-form">' +
        '<div class="eyebrow">' + (editing ? 'РЕДАКТИРОВАНИЕ ЗАПИСИ' : 'НОВАЯ ЗАПИСЬ') + '</div>' +
        '<h2>' + (editing ? 'Изменить запись' : 'Добавить запись') + '</h2>' +
        '<div class="smallmuted">Выбери существующего питомца или добавь нового — его карточка сохранится для следующих визитов.</div>' +
        '<form id="appointment-edit-form">' +
          '<div class="appointment-pet-search"><input type="search" id="appointment-pet-search" placeholder="Найти по имени или породе" autocomplete="off"><button type="button" id="appointment-pet-search-btn" class="inlineaction">Найти</button></div>' +
          '<label class="field"><span>ПИТОМЕЦ</span><select name="dogId" required>' +
            '<option value="" disabled' + (!appointment && !preselectedPetId ? ' selected' : '') + '>Выбери питомца</option>' +
            '<option value="none"' + (noCardAppointment ? ' selected' : '') + '>Новый питомец — создать карточку</option>' +
            pets.map(function(pet) {
              const selectedPetId = appointment ? Number(appointment.dog_id) : Number(preselectedPetId || 0);
              const selected = !noCardAppointment && Number(pet.id) === selectedPetId ? ' selected' : '';
              const variant = pet.breed_variant && String(pet.breed || "").toLocaleLowerCase("ru-RU").indexOf(String(pet.breed_variant).toLocaleLowerCase("ru-RU")) < 0
                ? ' · ' + esc(pet.breed_variant)
                : '';
              return '<option value="' + Number(pet.id) + '"' + selected + '>' + esc(pet.name) + (pet.breed ? ' · ' + esc(pet.breed) : '') + variant + '</option>';
            }).join("") +
          '</select></label>' +
          '<div id="appointment-no-card-fields" style="display:none">' +
            '<label class="field"><span>ИМЯ ПИТОМЦА</span><input name="noCardName" maxlength="100" placeholder="Например, Сайя" value="' + esc(noCardName) + '" disabled></label>' +
            '<label class="field"><span>ПОРОДА (НЕОБЯЗАТЕЛЬНО)</span><input name="noCardBreed" maxlength="120" placeholder="Например, шпиц" value="' + esc(noCardBreed) + '" disabled></label>' +
            '<label class="field" id="appointment-no-card-variant-field" style="display:none"><span id="appointment-no-card-variant-label">Размер / разновидность</span><select name="noCardBreedVariant" disabled></select><div class="breed-variant-help">Для правильного выбора услуг по прайсу.</div></label>' +
            '<div class="calendar-time-help">После сохранения карточка нового питомца появится в разделе «Питомцы». В следующих визитах её можно будет выбрать из списка.</div>' +
          '</div>' +
          '<label class="field"><span>ДАТА</span><input name="date" type="date" value="' + esc(dateValue) + '" required></label>' +
          '<label class="field"><span>ВРЕМЯ</span><input name="time" type="time" value="' + esc(timeValue) + '" required></label>' +
          '<div class="calendar-time-help">Записи создаются только на даты, отмеченные рабочими в календаре, и в пределах времени смены. Одно время нельзя занять двумя записями.</div>' +
          '<div class="appointment-form-error" id="appointment-form-error"></div>' +
          '<div class="appointment-form-actions" style="margin-top:14px">' +
            '<button type="submit" class="btn" id="appointment-form-save">' + (editing ? 'Сохранить изменения' : 'Добавить запись') + '</button>' +
            '<button type="button" class="btn secondary" id="appointment-form-cancel">Отмена</button>' +
            (editing && ["scheduled", "waiting"].includes(appointment.status)
              ? '<button type="button" class="btn secondary" id="appointment-form-delete" style="grid-column:1 / -1;border-color:#e3dada;color:#8b3434">Удалить запись</button>'
              : '') +
          '</div>' +
        '</form>' +
      '</section>';

    const form = document.getElementById("appointment-edit-form");
    const dogSelect = form.elements.dogId;
    const petSearchInput = document.getElementById("appointment-pet-search");
    const petSearchButton = document.getElementById("appointment-pet-search-btn");
    const knownPets = new Map(pets.map(function(pet){return [Number(pet.id), pet];}));
    function optionForPet(pet, selectedId) {
      const variant = pet.breed_variant && String(pet.breed || "").toLocaleLowerCase("ru-RU").indexOf(String(pet.breed_variant).toLocaleLowerCase("ru-RU")) < 0
        ? " · " + esc(pet.breed_variant)
        : "";
      return '<option value="' + Number(pet.id) + '"' + (Number(pet.id) === Number(selectedId) ? " selected" : "") + '>' +
        esc(pet.name) + (pet.breed ? " · " + esc(pet.breed) : "") + variant + '</option>';
    }
    async function searchAppointmentPets() {
      const query = String(petSearchInput.value || "").trim();
      const selectedValue = dogSelect.value;
      petSearchButton.disabled = true;
      petSearchButton.textContent = "Ищу…";
      try {
        const data = await api("/api/pets?q=" + encodeURIComponent(query));
        const found = data.pets || [];
        found.forEach(function(pet){knownPets.set(Number(pet.id), pet);});
        const selectedId = Number(selectedValue || 0);
        if (selectedId && selectedValue !== "none" && !found.some(function(pet){return Number(pet.id) === selectedId;})) {
          const selectedPet = knownPets.get(selectedId);
          if (selectedPet) found.unshift(selectedPet);
        }
        pets = found;
        dogSelect.innerHTML =
          '<option value="" disabled>Выбери питомца</option>' +
          '<option value="none">Новый питомец — создать карточку</option>' +
          pets.map(function(pet){return optionForPet(pet, selectedId);}).join("");
        dogSelect.value = selectedValue;
        if (dogSelect.value !== selectedValue) dogSelect.value = selectedId ? String(selectedId) : selectedValue;
        if (selectedValue === "none") dogSelect.value = "none";
      } catch(error) {
        showError(error);
      } finally {
        petSearchButton.disabled = false;
        petSearchButton.textContent = "Найти";
      }
    }
    petSearchButton.addEventListener("click", searchAppointmentPets);
    petSearchInput.addEventListener("keydown", function(event) {
      if (event.key === "Enter") {
        event.preventDefault();
        searchAppointmentPets();
      }
    });
    const noCardFields = document.getElementById("appointment-no-card-fields");
    const noCardNameInput = form.elements.noCardName;
    const noCardBreedInput = form.elements.noCardBreed;
    const variantField = document.getElementById("appointment-no-card-variant-field");
    const variantLabel = document.getElementById("appointment-no-card-variant-label");
    const variantSelect = form.elements.noCardBreedVariant;
    let variantRequest = 0;
    let previousVariantBreed = noCardBreed;
    let initialVariantValue = noCardBreedVariant;

    async function syncNoCardVariant(preserveCurrent) {
      const requestId = ++variantRequest;
      if (dogSelect.value !== "none" || !String(noCardBreedInput.value || "").trim()) {
        variantField.style.display = "none";
        variantSelect.disabled = true;
        variantSelect.required = false;
        variantSelect.innerHTML = "";
        return;
      }
      const breed = String(noCardBreedInput.value || "").trim();
      const data = await api("/api/breed-variants?breed=" + encodeURIComponent(breed) + "&species=dog");
      if (requestId !== variantRequest || dogSelect.value !== "none") return;
      if (!data.requiresVariant) {
        variantField.style.display = "none";
        variantSelect.disabled = true;
        variantSelect.required = false;
        variantSelect.innerHTML = "";
        previousVariantBreed = breed;
        initialVariantValue = "";
        return;
      }
      const keepExisting = !!preserveCurrent && breed === previousVariantBreed;
      const candidate = keepExisting
        ? (String(variantSelect.value || initialVariantValue || data.value || ""))
        : "";
      variantLabel.textContent = data.label || "Размер / разновидность";
      variantSelect.innerHTML = '<option value="">Выбери размер / разновидность</option>' +
        (data.options || []).map(function(option) {
          return '<option value="' + esc(option.value) + '">' + esc(option.label) + '</option>';
        }).join("");
      variantSelect.disabled = false;
      variantSelect.required = true;
      variantField.style.display = "block";
      variantSelect.value = (data.options || []).some(function(option){return option.value === candidate;})
        ? candidate
        : "";
      previousVariantBreed = breed;
      initialVariantValue = "";
    }

    function syncNoCardFields() {
      const active = dogSelect.value === "none";
      noCardFields.style.display = active ? "block" : "none";
      noCardNameInput.disabled = !active;
      noCardNameInput.required = active;
      noCardBreedInput.disabled = !active;
      if (!active) {
        variantField.style.display = "none";
        variantSelect.disabled = true;
        variantSelect.required = false;
      } else {
        syncNoCardVariant(true).catch(showError);
      }
    }

    dogSelect.addEventListener("change",syncNoCardFields);
    noCardBreedInput.addEventListener("change",function() {
      initialVariantValue = "";
      syncNoCardVariant(false).catch(showError);
    });
    noCardBreedInput.addEventListener("blur",function() {
      if (dogSelect.value === "none") syncNoCardVariant(true).catch(showError);
    });
    document.getElementById("appointment-form-cancel").addEventListener("click",function(){slot.innerHTML="";});
    const deleteAppointmentButton = document.getElementById("appointment-form-delete");
    if (deleteAppointmentButton) {
      deleteAppointmentButton.addEventListener("click", async function() {
        const petName = String(appointment.name || "питомца");
        const dateLabel = String(appointment.appointment_date || "");
        const timeLabel = String(appointment.appointment_time || "");
        const confirmed = window.confirm(
          "Удалить запись для «" + petName + "» от " + dateLabel + " в " + timeLabel + "?\n\n" +
          "Запись исчезнет из календаря. Карточка питомца останется. Удаление нельзя отменить."
        );
        if (!confirmed) return;

        const errorBox = document.getElementById("appointment-form-error");
        deleteAppointmentButton.disabled = true;
        deleteAppointmentButton.textContent = "Удаляю…";
        errorBox.style.display = "none";
        try {
          await api("/api/appointments/" + Number(appointment.id), { method: "DELETE" });
          slot.innerHTML = "";
          if (currentScreen === "calendar") {
            await renderCalendar();
          } else {
            await renderToday();
          }
        } catch(error) {
          errorBox.textContent = error.message || "Не удалось удалить запись.";
          errorBox.style.display = "block";
          deleteAppointmentButton.disabled = false;
          deleteAppointmentButton.textContent = "Удалить запись";
        }
      });
    }
    syncNoCardFields();

    form.addEventListener("submit",async function(event) {
      event.preventDefault();
      const saveButton = document.getElementById("appointment-form-save");
      const errorBox = document.getElementById("appointment-form-error");
      saveButton.disabled = true;
      saveButton.textContent = "Сохраняю…";
      errorBox.style.display = "none";
      try {
        if (dogSelect.value === "none") {
          const name = String(noCardNameInput.value || "").trim();
          if (!name) throw new Error("Укажи имя нового питомца.");
          await syncNoCardVariant(true);
          if (variantField.style.display !== "none" && !variantSelect.value) {
            throw new Error("Выбери размер или разновидность питомца для правильного прайса.");
          }
        }
        const body = {
          dogId: dogSelect.value === "none" ? "none" : Number(dogSelect.value),
          noCardName: String(noCardNameInput.value || "").trim(),
          noCardBreed: String(noCardBreedInput.value || "").trim(),
          noCardBreedVariant: String(variantSelect.value || ""),
          date: form.elements.date.value,
          time: form.elements.time.value
        };
        await api(editing ? "/api/appointments/" + Number(appointment.id) : "/api/appointments", {
          method:editing ? "PUT" : "POST",
          body:JSON.stringify(body)
        });
        if (currentScreen === "calendar" || body.date !== moscowISODate()) {
          calendarSelectedDate = body.date;
          calendarMonth = body.date.slice(0,7);
          await renderCalendar();
        } else {
          await renderToday();
        }
      } catch(error) {
        errorBox.textContent = error.message || "Не удалось сохранить запись.";
        errorBox.style.display = "block";
        saveButton.disabled = false;
        saveButton.textContent = editing ? "Сохранить изменения" : "Добавить запись";
      }
    });
    slot.scrollIntoView({behavior:"smooth",block:"start"});
  }

  function moscowISODate(date) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone:"Europe/Moscow", year:"numeric", month:"2-digit", day:"2-digit"
    }).formatToParts(date || new Date());
    const values = {};
    parts.forEach(function(part){ if (part.type !== "literal") values[part.type] = part.value; });
    return values.year + "-" + values.month + "-" + values.day;
  }
  function calendarMonthLabel(monthValue) {
    return new Intl.DateTimeFormat("ru-RU", {
      month:"long", year:"numeric", timeZone:"UTC"
    }).format(new Date(monthValue + "-01T12:00:00Z"));
  }
  function calendarDateLabel(dateValue) {
    return new Intl.DateTimeFormat("ru-RU", {
      weekday:"long", day:"numeric", month:"long", year:"numeric", timeZone:"UTC"
    }).format(new Date(dateValue + "T12:00:00Z"));
  }
  function moveCalendarMonth(delta) {
    const parts = calendarMonth.split("-").map(Number);
    const next = new Date(Date.UTC(parts[0], parts[1] - 1 + delta, 1));
    calendarMonth = next.getUTCFullYear() + "-" + String(next.getUTCMonth() + 1).padStart(2, "0");
    calendarSelectedDate = calendarMonth + "-01";
    renderCalendar().catch(showError);
  }
  async function renderCalendar() {
    currentScreen = "calendar";
    if (!calendarMonth) {
      const today = moscowISODate();
      calendarMonth = today.slice(0,7);
      calendarSelectedDate = today;
    }
    if (!calendarSelectedDate || calendarSelectedDate.slice(0,7) !== calendarMonth) {
      calendarSelectedDate = calendarMonth + "-01";
    }
    setHead("Календарь","Рабочие дни и время смен");
    content.innerHTML = '<div class="loading">Загружаю календарь…</div>';
    const data = await api("/api/work-shifts?month=" + encodeURIComponent(calendarMonth));
    const shifts = {};
    (data.shifts || []).forEach(function(shift){ shifts[shift.shift_date] = shift; });
    const monthParts = calendarMonth.split("-").map(Number);
    const year = monthParts[0], monthNumber = monthParts[1];
    const monthLastDate = new Date(Date.UTC(year, monthNumber, 0));
    const rangeEnd = year + "-" + String(monthNumber).padStart(2,"0") + "-" + String(monthLastDate.getUTCDate()).padStart(2,"0");
    const appointmentData = await api("/api/appointments?from=" + encodeURIComponent(calendarMonth + "-01") + "&to=" + encodeURIComponent(rangeEnd));
    const appointmentsByDate = {};
    (appointmentData.appointments || []).forEach(function(item) {
      if (!appointmentsByDate[item.appointment_date]) appointmentsByDate[item.appointment_date] = [];
      appointmentsByDate[item.appointment_date].push(item);
    });
    const selectedDateAppointments = appointmentsByDate[calendarSelectedDate] || [];
    const todayDate = moscowISODate();
    const firstWeekday = (new Date(Date.UTC(year,monthNumber-1,1)).getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(year,monthNumber,0)).getUTCDate();
    const cells = [];
    for (let blank = 0; blank < firstWeekday; blank++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(calendarMonth + "-" + String(day).padStart(2,"0"));
    }
    const selectedShift = shifts[calendarSelectedDate] || null;
    const selectedDateLabel = calendarDateLabel(calendarSelectedDate);
    const selectedHeading = selectedDateLabel.charAt(0).toUpperCase() + selectedDateLabel.slice(1);
    const weekdays = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].map(function(day){
      return '<div class="calendar-weekday">' + day + '</div>';
    }).join("");
    const dayCells = cells.map(function(dateValue) {
      if (!dateValue) return '<div class="calendar-day is-empty" aria-hidden="true"></div>';
      const dayNumber = Number(dateValue.slice(8,10));
      const shift = shifts[dateValue];
      const active = dateValue === calendarSelectedDate;
      const dayOfWeek = new Date(Date.UTC(year, monthNumber - 1, dayNumber)).getUTCDay();
      const weekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isToday = dateValue === todayDate;
      const dayAppointments = appointmentsByDate[dateValue] || [];
      return '<button type="button" class="calendar-day' +
        (shift ? ' is-working' : '') +
        (weekend ? ' is-weekend' : '') +
        (isToday ? ' is-today' : '') +
        (active && !calendarMultiSelectMode ? ' is-selected' : '') +
        (calendarMultiSelectMode && calendarSelectedDates.has(dateValue) ? ' is-multi-selected' : '') +
        '" data-calendar-date="' + dateValue + '" aria-label="' + esc(calendarDateLabel(dateValue)) +
        (shift ? ', рабочий день' : ', выходной') +
        (dayAppointments.length ? ', записей: ' + dayAppointments.length : '') + '">' +
        '<span class="calendar-day-number">' + dayNumber + '</span>' +
        (shift ? '<span class="calendar-day-dot"></span>' : '') +
        (dayAppointments.length ? '<span class="calendar-appointment-count">' + dayAppointments.length + ' зап.</span>' : '') +
        '</button>';
    }).join("");
    content.innerHTML =
      '<div class="calendar-multi-toolbar">' +
        '<div class="smallmuted">' + (calendarMultiSelectMode ? 'Нажимай на даты, чтобы выбрать несколько дней.' : 'Можно добавить смены сразу на несколько дат.') + '</div>' +
        '<button type="button" class="btn secondary" id="calendar-multi-toggle">' + (calendarMultiSelectMode ? 'Отменить выбор' : 'Выбрать дни') + '</button>' +
      '</div>' +
      '<div class="calendar-toolbar">' +
        '<button type="button" class="calendar-month-btn" id="calendar-prev" aria-label="Предыдущий месяц">‹</button>' +
        '<div class="calendar-month-title">' + esc(calendarMonthLabel(calendarMonth)) + '</div>' +
        '<button type="button" class="calendar-month-btn" id="calendar-next" aria-label="Следующий месяц">›</button>' +
      '</div>' +
      '<div class="calendar-grid calendar-weekdays">' + weekdays + '</div>' +
      '<div class="calendar-grid">' + dayCells + '</div>' +
      '<section class="calendar-multi-panel" id="calendar-multi-panel" ' + (calendarMultiSelectMode ? '' : 'hidden') + '>' +
        '<div class="sectionhead" style="margin:0"><div><h2>Добавить график работы</h2><div class="smallmuted" style="margin-top:5px">Выбрано дней: ' + calendarSelectedDates.size + '</div></div></div>' +
        '<div class="calendar-time-fields">' +
          '<label class="calendar-time-field"><span>НАЧАЛО СМЕНЫ</span><input type="time" class="calendar-time-input" id="calendar-multi-start" value="10:00" required></label>' +
          '<label class="calendar-time-field"><span>КОНЕЦ СМЕНЫ</span><input type="time" class="calendar-time-input" id="calendar-multi-end" value="20:00" required></label>' +
        '</div>' +
        '<div class="calendar-multi-actions">' +
          '<button type="button" class="btn" id="calendar-multi-save" ' + (calendarSelectedDates.size ? '' : 'disabled') + '>Добавить график работы</button>' +
          '<button type="button" class="btn secondary" id="calendar-multi-clear">Очистить даты</button>' +
        '</div>' +
      '</section>' +
      '<div class="calendar-legend">' +
        '<span class="calendar-legend-item"><i class="calendar-legend-mark working"></i>Рабочий день</span>' +
        '<span class="calendar-legend-item"><i class="calendar-legend-mark today"></i>Сегодня</span>' +
        '<span class="calendar-legend-item"><i class="calendar-legend-mark selected"></i>Выбрана дата</span>' +
        '<span class="calendar-legend-item"><i class="calendar-legend-mark"></i>Выходной</span>' +
      '</div>' +
      '<div class="calendar-summary"><span>Рабочих дней в месяце</span><strong>' + Object.keys(shifts).length + '</strong></div>' +
      '<section class="calendar-day-appointments">' +
        '<div class="sectionhead" style="margin:0 0 8px"><div><h2>Записи на дату</h2><div class="smallmuted" style="margin-top:5px">' + esc(selectedHeading) + '</div></div><button type="button" class="btn" id="calendar-add-appointment" ' + (selectedShift ? '' : 'disabled') + '>' + (selectedShift ? '＋ Добавить запись' : 'Сначала добавь смену') + '</button></div>' +
        (selectedDateAppointments.length ? selectedDateAppointments.map(function(item) {
          return '<article class="appointment-card">' +
            '<div class="appointment-card-time">' + esc(item.appointment_time || "—") + '</div>' +
            '<div><div class="appointment-card-name">' + esc(item.name) + '</div><div class="appointment-card-meta">' + esc([item.breed, item.species === "cat" ? "кошка" : "собака", statusText(item.status)].filter(Boolean).join(" · ")) + '</div></div>' +
            ([ "scheduled", "waiting" ].includes(item.status)
              ? '<div style="display:flex;flex-direction:column;gap:6px">' +
                  '<button type="button" class="inlineaction" data-edit-appointment="' + Number(item.id) + '">Изменить запись</button>' +
                  '<button type="button" class="inlineaction" data-edit-start-time="' + Number(item.id) + '" data-current-start-time="' + esc(item.appointment_time || "") + '" data-visit-status="' + esc(item.status) + '">Изменить время</button>' +
                  '<div data-start-time-editor-slot="' + Number(item.id) + '"></div>' +
                  appointmentStatusActionsHtml(item) +
                '</div>'
              : '<span class="status">' + esc(statusText(item.status)) + '</span>') +
          '</article>';
        }).join("") : '<div class="empty">На эту дату пока нет записей.</div>') +
        '<div id="appointment-editor-slot"></div>' +
      '</section>' +
      '<section class="calendar-editor">' +
        '<div class="eyebrow">' + (selectedShift ? 'РАБОЧАЯ СМЕНА' : 'ВЫХОДНОЙ') + '</div>' +
        '<div class="calendar-editor-title">' + esc(selectedHeading) + '</div>' +
        '<div class="smallmuted">' + (selectedShift ? 'Измени часы смены или убери этот рабочий день.' : 'Добавь рабочий день и задай время приёма. Для создания записи сначала укажи смену.') + '</div>' +
        '<div class="calendar-time-fields">' +
          '<label class="calendar-time-field"><span>НАЧАЛО СМЕНЫ</span><input type="time" class="calendar-time-input" id="calendar-start" value="' + esc(selectedShift ? selectedShift.start_time : '10:00') + '" required></label>' +
          '<label class="calendar-time-field"><span>КОНЕЦ СМЕНЫ</span><input type="time" class="calendar-time-input" id="calendar-end" value="' + esc(selectedShift ? selectedShift.end_time : '20:00') + '" required></label>' +
        '</div>' +
        '<div class="calendar-editor-actions">' +
          '<button type="button" class="btn" id="calendar-save">' + (selectedShift ? 'Сохранить изменения' : 'Добавить рабочий день') + '</button>' +
          (selectedShift ? '<button type="button" class="btn secondary" id="calendar-remove">Убрать рабочий день</button>' : '<button type="button" class="btn secondary" id="calendar-today">К текущему месяцу</button>') +
        '</div>' +
        '<div class="calendar-helper">При удалении рабочего дня записи клиентов не удаляются — меняется только график смен.</div>' +
      '</section>';
    document.getElementById("calendar-add-appointment").addEventListener("click",function() {
      openAppointmentEditor(null, calendarSelectedDate, selectedShift).catch(showError);
    });
    content.querySelectorAll("[data-edit-appointment]").forEach(function(button) {
      button.addEventListener("click",function() {
        const appointment = selectedDateAppointments.find(function(item){return Number(item.id) === Number(button.dataset.editAppointment);});
        if (appointment) openAppointmentEditor(appointment, calendarSelectedDate, selectedShift).catch(showError);
      });
    });
    bindStartTimeEditorButtons(content, function(){return renderCalendar();});
    bindEndTimeEditorButtons(content, function(){return renderCalendar();});
    bindAppointmentStatusButtons(content, function(){return renderCalendar();});
    document.getElementById("calendar-multi-toggle").addEventListener("click",function() {
      calendarMultiSelectMode = !calendarMultiSelectMode;
      if (!calendarMultiSelectMode) calendarSelectedDates.clear();
      renderCalendar().catch(showError);
    });
    document.getElementById("calendar-multi-clear").addEventListener("click",function() {
      calendarSelectedDates.clear();
      renderCalendar().catch(showError);
    });
    document.getElementById("calendar-multi-save").addEventListener("click",async function() {
      const dates = Array.from(calendarSelectedDates).sort();
      const startTime = document.getElementById("calendar-multi-start").value;
      const endTime = document.getElementById("calendar-multi-end").value;
      if (!dates.length) { showError(new Error("Выбери хотя бы один день в календаре.")); return; }
      if (!startTime || !endTime || startTime >= endTime) { showError(new Error("Проверь время начала и окончания смены.")); return; }
      const saveButton = document.getElementById("calendar-multi-save");
      saveButton.disabled = true;
      saveButton.textContent = "Добавляю график…";
      try {
        for (const shiftDate of dates) {
          await api("/api/work-shifts", {method:"POST",body:JSON.stringify({date:shiftDate,startTime,endTime})});
        }
        calendarSelectedDates.clear();
        calendarMultiSelectMode = false;
        await renderCalendar();
      } catch(error) {
        showError(error);
        saveButton.disabled = false;
        saveButton.textContent = "Повторить добавление";
      }
    });
    document.getElementById("calendar-prev").addEventListener("click",function(){moveCalendarMonth(-1);});
    document.getElementById("calendar-next").addEventListener("click",function(){moveCalendarMonth(1);});
    content.querySelectorAll("[data-calendar-date]").forEach(function(button) {
      button.addEventListener("click",function() {
        const clickedDate = button.dataset.calendarDate;
        if (calendarMultiSelectMode) {
          if (calendarSelectedDates.has(clickedDate)) calendarSelectedDates.delete(clickedDate);
          else calendarSelectedDates.add(clickedDate);
        } else {
          calendarSelectedDate = clickedDate;
        }
        renderCalendar().catch(showError);
      });
    });
    document.getElementById("calendar-save").addEventListener("click",async function() {
      const startTime = document.getElementById("calendar-start").value;
      const endTime = document.getElementById("calendar-end").value;
      if (!startTime || !endTime || startTime >= endTime) {
        showError(new Error("Проверь время начала и окончания смены."));
        return;
      }
      const saveButton = document.getElementById("calendar-save");
      saveButton.disabled = true;
      saveButton.textContent = "Сохраняю…";
      try {
        await api("/api/work-shifts", {
          method:"POST",
          body:JSON.stringify({date:calendarSelectedDate,startTime:startTime,endTime:endTime})
        });
        await renderCalendar();
      } catch(error) {
        showError(error);
      }
    });
    const removeButton = document.getElementById("calendar-remove");
    if (removeButton) {
      removeButton.addEventListener("click",async function() {
        if (!confirm("Убрать рабочий день " + calendarDateLabel(calendarSelectedDate) + "? Записи клиентов останутся.")) return;
        removeButton.disabled = true;
        removeButton.textContent = "Убираю…";
        try {
          await api("/api/work-shifts?date=" + encodeURIComponent(calendarSelectedDate), {method:"DELETE"});
          await renderCalendar();
        } catch(error) {
          showError(error);
        }
      });
    } else {
      document.getElementById("calendar-today").addEventListener("click",function() {
        const today = moscowISODate();
        calendarMonth = today.slice(0,7);
        calendarSelectedDate = today;
        renderCalendar().catch(showError);
      });
    }
  }

  const PET_CARD_FIELDS = [
    ["name","Имя","input"],
    ["species","Вид","select"],
    ["breed","Порода","input"],
    ["age","Возраст","input"],
    ["comment","Комментарий","textarea"]
  ];

  function petCardFormHtml(pet) {
    const fieldsHtml = PET_CARD_FIELDS.map(function(field) {
      const key = field[0], label = field[1], type = field[2];
      if (type === "select") {
        return '<label class="field"><span>' + esc(label) + '</span><select name="species" required>' +
          '<option value="dog" ' + (pet.species !== "cat" ? "selected" : "") + '>Собака</option>' +
          '<option value="cat" ' + (pet.species === "cat" ? "selected" : "") + '>Кошка</option>' +
          '</select></label>';
      }
      if (type === "textarea") {
        return '<label class="field"><span>' + esc(label) + '</span><textarea class="formtextarea" name="' + key + '" rows="6">' + esc(pet[key] || "") + '</textarea></label>';
      }
      const fieldMarkup = '<label class="field"><span>' + esc(label) + '</span><input name="' + key + '" value="' + esc(pet[key] || "") + '" ' + (key === "name" ? 'required maxlength="100"' : "") + '></label>';
      if (key !== "breed") return fieldMarkup;
      return fieldMarkup +
        '<label class="field breed-variant-field" id="breed-variant-field">' +
          '<span id="breed-variant-label">Размер / разновидность по прайсу</span>' +
          '<select name="breed_variant" id="pet-breed-variant"></select>' +
          '<div class="breed-variant-help">Выбирается один раз и сохраняется в карточке питомца.</div>' +
        '</label>';
    }).join("");
    return '<form class="petform" id="pet-card-form">' + fieldsHtml +
      '<button class="btn full" type="submit" id="pet-card-save">Сохранить карточку</button>' +
      '<button class="btn secondary full" type="button" id="pet-card-cancel">Отмена</button>' +
      '</form>';
  }

  function bindPetCardForm(slot, pet, petId) {
    slot.innerHTML = petCardFormHtml(pet || {});
    const form = document.getElementById("pet-card-form");
    const breedInput = form.elements.breed;
    const speciesInput = form.elements.species;
    const variantField = document.getElementById("breed-variant-field");
    const variantSelect = document.getElementById("pet-breed-variant");
    const variantLabel = document.getElementById("breed-variant-label");
    let previousBreed = String((pet && pet.breed) || "");
    let previousGroupId = "";
    let variantRequest = 0;

    async function syncBreedVariant(preserveCurrent) {
      const requestId = ++variantRequest;
      const currentBreed = String(breedInput.value || "").trim();
      const species = speciesInput.value || "dog";
      const data = await api("/api/breed-variants?breed=" + encodeURIComponent(currentBreed) + "&species=" + encodeURIComponent(species));
      if (requestId !== variantRequest) return;
      if (!data.requiresVariant) {
        variantField.style.display = "none";
        variantSelect.innerHTML = "";
        variantSelect.value = "";
        previousBreed = currentBreed;
        previousGroupId = "";
        return;
      }
      const currentValue = String(variantSelect.value || "");
      const previousCardValue = currentBreed === String((pet && pet.breed) || "")
        ? String((pet && pet.breed_variant) || data.value || "")
        : "";
      const canKeep = !!preserveCurrent && (
        currentBreed === previousBreed ||
        (!!previousGroupId && previousGroupId === data.groupId)
      );
      const candidate = canKeep ? (currentValue || previousCardValue) : String(data.value || "");
      variantField.style.display = "block";
      variantLabel.textContent = data.label || "Размер / разновидность по прайсу";
      variantSelect.innerHTML = '<option value="">Выбери один раз</option>' +
        (data.options || []).map(function(option) {
          return '<option value="' + esc(option.value) + '">' + esc(option.label) + '</option>';
        }).join("");
      variantSelect.value = (data.options || []).some(function(option){return option.value === candidate;})
        ? candidate
        : String(data.value || "");
      previousBreed = currentBreed;
      previousGroupId = data.groupId || "";
    }

    document.getElementById("pet-card-cancel").addEventListener("click",function(){slot.innerHTML="";});
    breedInput.addEventListener("change",function(){syncBreedVariant(false).catch(showError);});
    speciesInput.addEventListener("change",function(){syncBreedVariant(false).catch(showError);});
    syncBreedVariant(true).catch(showError);

    form.addEventListener("submit",async function(event) {
      event.preventDefault();
      const saveButton = document.getElementById("pet-card-save");
      saveButton.disabled = true;
      saveButton.textContent = "Сохраняю…";
      try {
        await syncBreedVariant(true);
        const body = {};
        PET_CARD_FIELDS.forEach(function(field) {
          body[field[0]] = form.elements[field[0]].value;
        });
        body.breed_variant = variantField.style.display === "none" ? "" : variantSelect.value;
        if (variantField.style.display !== "none" && !body.breed_variant) {
          throw new Error("Выбери размер или разновидность питомца один раз — это нужно для правильного прайса.");
        }
        const result = await api(petId ? "/api/pets/" + petId : "/api/pets", {
          method: "POST",
          body: JSON.stringify(body)
        });
        await renderPet(Number(petId || result.id));
      } catch(error) {
        saveButton.disabled = false;
        saveButton.textContent = "Сохранить карточку";
        const oldError = form.querySelector(".pet-variant-error");
        if (oldError) oldError.remove();
        const errorBox = document.createElement("div");
        errorBox.className = "appointment-form-error pet-variant-error";
        errorBox.textContent = error.message || "Не удалось сохранить карточку.";
        errorBox.style.display = "block";
        form.appendChild(errorBox);
      }
    });
    slot.scrollIntoView({behavior:"smooth",block:"start"});
  }

  async function renderPets() {
    currentScreen = "pets";
    setHead("Питомцы","");
    clearObjectUrls();
    content.innerHTML =
      '<div class="searchbar"><input id="pet-search" placeholder="Найти питомца по имени или породе" value="' + esc(petQuery) + '" autocomplete="off"><button id="pet-search-btn">Найти</button></div>' +
      '<div class="sectionhead" style="margin-top:4px"><span class="count" id="pet-count">Загрузка карточек</span><button class="btn" type="button" id="add-pet">＋ Добавить</button></div>' +
      '<div id="pet-editor-slot"></div>' +
      '<div id="pet-list" class="pet-grid"><div class="loading">Загружаю карточки…</div></div>';

    const searchInput = document.getElementById("pet-search");
    const searchButton = document.getElementById("pet-search-btn");
    document.getElementById("add-pet").addEventListener("click",function() {
      bindPetCardForm(document.getElementById("pet-editor-slot"), {name:"",species:"dog"}, null);
    });

    async function runSearch() {
      petQuery = searchInput.value.trim();
      clearObjectUrls();
      const host = document.getElementById("pet-list");
      const count = document.getElementById("pet-count");
      host.innerHTML = '<div class="loading">Ищу питомцев…</div>';
      try {
        const data = await api("/api/pets?q=" + encodeURIComponent(petQuery));
        const pets = data.pets || [];
        if (count) count.textContent = pets.length + (pets.length === 100 ? "+" : "") + (pets.length === 1 ? " питомец" : pets.length > 1 && pets.length < 5 ? " питомца" : " питомцев");
        host.innerHTML = pets.length ? pets.map(function(pet) {
          const shownBreedVariant = pet.breed_variant && String(pet.breed || "").toLocaleLowerCase("ru-RU").indexOf(String(pet.breed_variant).toLocaleLowerCase("ru-RU")) < 0 ? pet.breed_variant : "";
          const breedDescription = [pet.breed, shownBreedVariant].filter(Boolean).join(" · ");
          const initials = String(pet.name || "?").trim().split(/\s+/).slice(0,2).map(function(part){return part.charAt(0);}).join("").toUpperCase();
          const cover = pet.cover_photo_id
            ? '<div class="pet-cover-placeholder" data-photo-fallback>' + esc(initials) + '</div><img alt="Фото питомца" loading="lazy" style="display:none" data-cover-photo-id="' + Number(pet.cover_photo_id) + '">'
            : '<div class="pet-cover-placeholder">' + esc(initials) + '</div>';
          return '<article class="pet-card" role="button" tabindex="0" data-pet-id="' + Number(pet.id) + '">' +
            '<div class="pet-cover">' + cover + '</div>' +
            '<div class="pet-card-body"><div class="petname">' + esc(pet.name) + '</div>' +
            (breedDescription ? '<div class="petbreed">' + esc(breedDescription) + '</div>' : '') +
            '</div></article>';
        }).join("") : '<div class="empty" style="grid-column:1/-1">Питомцев не найдено. Попробуй изменить запрос или добавь новую карточку.</div>';

        pets.filter(function(pet){return !!pet.cover_photo_id;}).forEach(function(pet) {
          const image = host.querySelector('[data-cover-photo-id="' + Number(pet.cover_photo_id) + '"]');
          loadPrivatePhotoWhenVisible(image, pet.cover_photo_id, pet.cover_photo_type === "cover" ? "cover" : pet.cover_photo_type === "visit" ? "visit" : "grooming");
        });
      } catch(error) {
        showError(error);
      }
    }

    searchButton.addEventListener("click", runSearch);
    searchInput.addEventListener("keydown", function(e) {
      if (e.key === "Enter") runSearch();
    });
    content.onclick = function(e) {
      const row = e.target.closest("[data-pet-id]");
      if (row) renderPet(Number(row.dataset.petId)).catch(showError);
    };
    content.onkeydown = function(e) {
      const row = e.target.closest("[data-pet-id]");
      if (row && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        renderPet(Number(row.dataset.petId)).catch(showError);
      }
    };
    await runSearch();
  }
  function detailRow(label,value) {
    return '<div class="detailrow"><div class="key">' + esc(label) + '</div><div class="val">' + esc(value || "—") + '</div></div>';
  }
  function isGroomingCardExcluded(pet) {
    if (!pet || pet.species !== "dog") return true;
    const breed = String(pet.breed || "")
      .toLowerCase()
      .replace(/ё/g, "е")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zа-я0-9]+/g, " ")
      .trim();
    const excludedBreeds = [
      "йорк", "york",
      "мопс", "pug",
      "чихуахуа", "chihuahua",
      "бульдог", "bulldog",
      "кхс", "китайская хохлатая", "chinese crested",
      "джек рассел", "джекрассел", "jack russell",
      "кавалер", "cavalier",
      "такса", "dachshund",
      "той терьер", "тойтерьер", "русский той", "toy terrier",
      "фокстерьер", "фокс терьер", "fox terrier",
      "басенджи", "basenji",
      "баварская гончая", "bavarian mountain hound", "bayerischer gebirgsschweisshund",
      "американский кокер", "american cocker",
      "спаниель", "spaniel",
      "пти брабансон", "пти брабансона", "petit brabancon", "brabancon",
      "шпиц", "spitz", "pomeranian"
    ];
    return excludedBreeds.some(function(name) {
      return breed.indexOf(name) !== -1;
    });
  }

  async function renderPet(id) {
    currentScreen = "pet-detail";
    setHead("Карточка","Данные питомца");
    clearObjectUrls();
    content.innerHTML = '<div class="loading">Открываю карточку…</div>';

    const data = await api("/api/pets/" + id);
    const pet = data.pet || {};
    const card = data.groomingCard || {};
    const photos = data.photos || [];
    const coverInitials = String(pet.name || "?").trim().split(/\s+/).slice(0,2).map(function(part){return part.charAt(0);}).join("").toUpperCase();
    const profilePhoto = data.profilePhoto || null;
    const profilePhotoType = "cover";
    const profileCover = profilePhoto
      ? '<span class="profile-fallback" data-photo-fallback>' + esc(coverInitials) + '</span><img alt="Фото питомца" data-profile-photo data-cover-photo-id="' + Number(profilePhoto.id) + '" src="" style="display:none">'
      : '<span class="profile-fallback">' + esc(coverInitials) + '</span>';
    const cardFields = [
      ["body_length","Длина корпуса"],
      ["legs_length","Длина лап"]
    ];

    const cardSection = pet.species === "dog" && !isGroomingCardExcluded(pet)
      ? '<section class="detailsection"><div class="sectionhead" style="margin:0 0 12px"><h3 style="margin:0">Карта стрижки</h3></div>' +
        detailRow("Длина корпуса",card.body_length) +
        detailRow("Длина лап",card.legs_length) +
        '<button class="btn secondary full" type="button" id="edit-card">Редактировать карту</button>' +
        '<div id="card-form-slot"></div>' +
        '</section>'
      : "";

    const photoSection = data.photoArchiveAllowed
      ? '<section class="detailsection"><h3>Фото-примеры для карты стрижки</h3><div class="smallmuted" style="margin:-4px 0 12px">Фото-примеры стрижки.</div>' +
        (photos.length
          ? '<div class="photo-grid">' + photos.map(function(photo) {
              return '<div class="photo-tile"><img alt="Фото-пример для карты стрижки" loading="lazy" data-photo-id="' + Number(photo.id) + '" src=""></div>';
            }).join("") + '</div>'
          : '<div class="smallmuted" style="margin:10px 0 14px">Фотографий пока нет.</div>') +
        '<label class="btn secondary filelabel">Добавить фото-пример<input id="photo-upload" type="file" accept="image/*"></label>' +
        '<div class="smallmuted" style="margin-top:9px">Изображение до 10 МБ. Архив хранится отдельно от главного фото и истории визитов.</div>' +
        '</section>'
      : "";

    content.innerHTML =
      '<button class="back" id="back-pets">← Все питомцы</button>' +
      '<div class="profile-hero"><div><div class="eyebrow">ПИТОМЕЦ</div><div class="detailtitle">' + esc(pet.name) + '</div><div class="detailbreed">' + esc([pet.species === "cat" ? "Кошка" : "Собака",pet.breed,pet.breed_variant && String(pet.breed || "").toLocaleLowerCase("ru-RU").indexOf(String(pet.breed_variant).toLocaleLowerCase("ru-RU")) < 0 ? pet.breed_variant : ""].filter(Boolean).join(" · ")) + '</div></div><div class="profile-mark">' + profileCover + '</div></div>' +
      '<section class="detailsection photo-purpose"><h3>Главное фото питомца</h3><div class="smallmuted">Фото в общем списке питомцев.</div><label class="btn secondary filelabel full">' + (data.profilePhoto ? "Заменить главное фото" : "Добавить главное фото") + '<input id="cover-photo-upload" type="file" accept="image/*"></label></section>' +
      '<section class="detailsection"><h3>О питомце</h3>' +
      detailRow("Возраст",pet.age) +
      detailRow("Комментарий",pet.comment) + '</section>' +
      '<button class="btn secondary full" type="button" id="repeat-appointment">＋ Записать снова</button>' +
      '<div id="appointment-editor-slot"></div>' +
      '<button class="btn secondary full" type="button" id="edit-pet">Редактировать карточку питомца</button>' +
      '<div id="pet-card-editor-slot"></div>' +
      cardSection +
      photoSection +
      '<section class="detailsection"><h3>История визитов</h3><div id="pet-visit-history-slot"><div class="smallmuted">Загружаю историю…</div></div></section>' +
      '';

    document.getElementById("back-pets").addEventListener("click",function(){renderPets().catch(showError);});
    document.getElementById("repeat-appointment").addEventListener("click",function() {
      openAppointmentEditor(null, moscowISODate(), null, Number(id)).catch(showError);
    });
    document.getElementById("edit-pet").addEventListener("click",function() {
      bindPetCardForm(document.getElementById("pet-card-editor-slot"), pet, id);
    });

    const editCardButton = document.getElementById("edit-card");
    if (editCardButton) {
      editCardButton.addEventListener("click",function() {
        const slot = document.getElementById("card-form-slot");
        slot.innerHTML =
          '<form id="card-edit-form" class="cardform">' +
          cardFields.map(function(field) {
            return '<label class="field"><span>' + esc(field[1]) + '</span><textarea class="formtextarea" name="' + esc(field[0]) + '" rows="2">' + esc(card[field[0]] || "") + '</textarea></label>';
          }).join("") +
          '<button class="btn full" type="submit" id="card-save">Сохранить карту</button>' +
          '<button class="btn secondary full" type="button" id="card-cancel">Отмена</button>' +
          '</form>';
        document.getElementById("card-cancel").addEventListener("click",function(){slot.innerHTML="";});
        document.getElementById("card-edit-form").addEventListener("submit",async function(event) {
          event.preventDefault();
          const form = event.currentTarget;
          const body = {};
          cardFields.forEach(function(field) {
            body[field[0]] = form.elements[field[0]].value;
          });
          const saveButton = document.getElementById("card-save");
          saveButton.disabled = true;
          saveButton.textContent = "Сохраняю…";
          try {
            await api("/api/pets/" + id + "/grooming-card",{
              method:"POST",
              body:JSON.stringify(body)
            });
            await renderPet(id);
          } catch(error) {
            showError(error);
          }
        });
        slot.scrollIntoView({behavior:"smooth",block:"start"});
      });
    }

    const coverPhotoInput = document.getElementById("cover-photo-upload");
    if (coverPhotoInput) {
      coverPhotoInput.addEventListener("change",async function() {
        const imageFile = coverPhotoInput.files && coverPhotoInput.files[0];
        if (!imageFile) return;
        if (!String(imageFile.type || "").startsWith("image/")) {
          showError(new Error("Выбери изображение."));
          return;
        }
        if (imageFile.size > 10 * 1024 * 1024) {
          showError(new Error("Размер фотографии должен быть не больше 10 МБ."));
          return;
        }
        coverPhotoInput.disabled = true;
        try {
          const formData = new FormData();
          const preparedPhoto = await preparePhotoForStorage(imageFile);
          formData.append("photo", preparedPhoto, preparedPhoto.name);
          await api("/api/pets/" + id + "/cover-photo",{
            method:"POST",
            body:formData
          });
          await renderPet(id);
        } catch(error) {
          showError(error);
          coverPhotoInput.disabled = false;
        }
      });
    }

    const photoInput = document.getElementById("photo-upload");
    if (photoInput) {
      photoInput.addEventListener("change",async function() {
        const imageFile = photoInput.files && photoInput.files[0];
        if (!imageFile) return;
        if (!String(imageFile.type || "").startsWith("image/")) {
          showError(new Error("Выбери изображение."));
          return;
        }
        if (imageFile.size > 10 * 1024 * 1024) {
          showError(new Error("Размер фотографии должен быть не больше 10 МБ."));
          return;
        }
        photoInput.disabled = true;
        try {
          const formData = new FormData();
          const preparedPhoto = await preparePhotoForStorage(imageFile);
          formData.append("photo", preparedPhoto, preparedPhoto.name);
          await api("/api/pets/" + id + "/grooming-photos",{
            method:"POST",
            body:formData
          });
          await renderPet(id);
        } catch(error) {
          showError(error);
        }
      });
    }

    const profileImage = content.querySelector("[data-profile-photo]");
    const galleryImages = photos.map(function(photo) {
      return loadPrivatePhoto(content.querySelector('[data-photo-id="' + Number(photo.id) + '"]'), photo.id);
    });
    if (profileImage && profilePhoto) galleryImages.push(loadPrivatePhoto(profileImage, profilePhoto.id, profilePhotoType));

    const historySlot = document.getElementById("pet-visit-history-slot");
    try {
      historySlot.innerHTML = '<div id="pet-visit-cards"></div><div id="pet-history-more-slot"></div>';
      let petVisitsOffset = 0;
      const petVisitsPageSize = 50;

      function petVisitCardHtml(item) {
        return '<article class="history-card" data-pet-visit-id="' + Number(item.id) + '">' +
          '<div class="history-top"><div><div class="history-name">' + esc(dateText(item.appointment_date)) + '</div><div class="history-meta">' + esc(statusText(item.status)) + (item.actual_duration_minutes ? ' · ' + esc(formatDuration(item.actual_duration_minutes)) : '') + '</div></div>' +
          '<div class="history-time">' + esc(item.actual_start_time || item.appointment_time || "—") + '</div></div>' +
          (item.procedures ? '<div class="history-procedures">' + esc(item.procedures) + '</div>' : '') +
          visitPhotoSectionHtml(item) +
          '<div class="pet-foot"><span>ВИЗИТ № ' + Number(item.id) + '</span><span style="font-size:11px;font-weight:750;color:#111">' + (Number(item.earned || 0) ? money(item.earned) : '') + '</span></div>' +
          '</article>';
      }

      async function bindPetVisitPage(items) {
        const photoJobs = [];
        items.forEach(function(item) {
          const article = historySlot.querySelector('[data-pet-visit-id="' + Number(item.id) + '"]');
          (item.photos || []).forEach(function(photo) {
            photoJobs.push(loadPrivatePhotoWhenVisible(
              article && article.querySelector('[data-visit-photo="' + Number(photo.id) + '"]'),
              photo.id,
              "visit"
            ));
          });
          if (article) bindVisitPhotoUpload(article, function(){return renderPet(id);});
        });
        await Promise.all(photoJobs);
      }
      async function loadPetVisitPage() {
        const moreSlot = document.getElementById("pet-history-more-slot");
        const moreButton = document.getElementById("pet-history-more");
        if (moreButton) {
          moreButton.disabled = true;
          moreButton.textContent = "Загружаю…";
        }
        const page = await api("/api/visits?dogId=" + encodeURIComponent(id) +
          "&limit=" + petVisitsPageSize + "&offset=" + petVisitsOffset);
        const items = page.visits || [];
        const cardHost = document.getElementById("pet-visit-cards");
        if (!petVisitsOffset && !items.length) {
          cardHost.innerHTML = '<div class="smallmuted">Завершённых визитов пока нет.</div>';
        } else if (items.length) {
          cardHost.insertAdjacentHTML("beforeend", items.map(petVisitCardHtml).join(""));
          await bindPetVisitPage(items);
        }
        petVisitsOffset += items.length;
        moreSlot.innerHTML = page.hasMore
          ? '<button type="button" class="btn secondary full" id="pet-history-more">Загрузить ещё визиты</button>'
          : "";
        const nextButton = document.getElementById("pet-history-more");
        if (nextButton) nextButton.addEventListener("click", function() {
          loadPetVisitPage().catch(showError);
        });
      }

      await loadPetVisitPage();
    } catch(error) {
      historySlot.innerHTML = '<div class="smallmuted">Не удалось загрузить историю визитов.</div>';
    }
    await Promise.all(galleryImages);
  }
  async function renderVisits() {
    currentScreen = "visits";
    setHead("Визиты", "");
    clearObjectUrls();

    const today = moscowISODate();
    const currentYear = Number(today.slice(0,4));
    const currentMonth = Number(today.slice(5,7));
    const monthOptions = ['<option value="">Все месяцы</option>'];
    for (let offset = 0; offset < 48; offset++) {
      const date = new Date(Date.UTC(currentYear, currentMonth - 1 - offset, 1));
      const value = date.getUTCFullYear() + "-" + String(date.getUTCMonth() + 1).padStart(2, "0");
      const label = new Intl.DateTimeFormat("ru-RU", {month:"long",year:"numeric",timeZone:"UTC"}).format(date);
      monthOptions.push('<option value="' + value + '"' + (visitsMonthFilter === value ? " selected" : "") + '>' +
        label.charAt(0).toLocaleUpperCase("ru-RU") + label.slice(1) + '</option>');
    }

    content.innerHTML =
      '<div class="searchbar"><input id="visit-search" placeholder="Найти питомца" value="' + esc(visitsSearchQuery) + '" autocomplete="off"><button type="button" id="visit-search-btn">Найти</button></div>' +
      '<div class="history-filters">' +
        '<label><span>Статус</span><select id="visit-status-filter">' +
          '<option value="all"' + (visitsStatusFilter === "all" ? " selected" : "") + '>Все визиты</option>' +
          '<option value="completed"' + (visitsStatusFilter === "completed" ? " selected" : "") + '>Завершённые</option>' +
          '<option value="in_progress"' + (visitsStatusFilter === "in_progress" ? " selected" : "") + '>В работе</option>' +
          '<option value="cancelled"' + (visitsStatusFilter === "cancelled" ? " selected" : "") + '>Отменённые</option>' +
          '<option value="no_show"' + (visitsStatusFilter === "no_show" ? " selected" : "") + '>Неявки</option>' +
        '</select></label>' +
        '<label><span>Месяц</span><select id="visit-month-filter">' + monthOptions.join("") + '</select></label>' +
      '</div>' +
      '<div class="sectionhead" style="margin-top:0"><h2>История визитов</h2><span class="count" id="visits-count">Загрузка…</span></div>' +
      '<div id="visit-history-list"><div class="loading">Загружаю визиты…</div></div>' +
      '<div id="visits-more-slot"></div>';

    const searchInput = document.getElementById("visit-search");
    const searchButton = document.getElementById("visit-search-btn");
    const statusSelect = document.getElementById("visit-status-filter");
    const monthSelect = document.getElementById("visit-month-filter");
    const listHost = document.getElementById("visit-history-list");
    const countHost = document.getElementById("visits-count");
    const moreSlot = document.getElementById("visits-more-slot");
    const pageSize = 50;
    let offset = 0;
    let loading = false;
    let total = 0;

    function visitCardHtml(item) {
      const date = dateText(item.appointment_date);
      const time = item.actual_start_time || item.appointment_time || "—";
      const duration = Number(item.actual_duration_minutes || 0);
      const earned = Number(item.earned || 0);
      return '<article class="history-card" data-history-visit-id="' + Number(item.id) + '">' +
        '<div class="history-top"><div><div class="history-name">' + esc(item.name) + '</div><div class="history-meta">' +
          esc([item.species === "cat" ? "кошка" : "собака", item.breed, item.breed_variant && String(item.breed || "").toLocaleLowerCase("ru-RU").indexOf(String(item.breed_variant).toLocaleLowerCase("ru-RU")) < 0 ? item.breed_variant : ""].filter(Boolean).join(" · ")) +
          '<br>' + esc(date) + ' · ' + esc(statusText(item.status)) +
        '</div></div><div class="history-time">' + esc(time) + '</div></div>' +
        (["cancelled","no_show"].includes(item.status) ? "" :
          '<button type="button" class="inlineaction primary-action" data-edit-start-time="' + Number(item.id) +
          '" data-current-start-time="' + esc(item.actual_start_time || item.appointment_time || "") +
          '" data-visit-status="' + esc(item.status) + '">✎ Изменить время начала</button>' +
          '<div data-start-time-editor-slot="' + Number(item.id) + '"></div>') +
        (item.status === "completed"
          ? '<button type="button" class="inlineaction" data-edit-end-time="' + Number(item.id) +
            '" data-current-end-time="' + esc(item.actual_end_time || "") +
            '">✎ Изменить время окончания</button><div data-end-time-editor-slot="' + Number(item.id) + '"></div>'
          : "") +
        (item.status === "completed" ? '<button type="button" class="inlineaction" data-edit-visit-price="' + Number(item.id) + '">Изменить стоимость</button>' : "") +
        '<button type="button" class="inlineaction visit-history-toggle" data-toggle-history-detail="' + Number(item.id) + '" aria-expanded="false">Услуги и сумма ↓</button>' +
        '<div class="visit-detail-panel" id="history-visit-detail-' + Number(item.id) + '" hidden></div>' +
        visitPhotoSectionHtml(item) +
        '<div class="pet-foot"><span>' + (duration ? 'ДЛИТЕЛЬНОСТЬ · ' + esc(formatDuration(duration)) : 'ВИЗИТ № ' + Number(item.id)) +
        '</span><span style="font-size:11px;font-weight:750;color:#111">' + (earned ? money(earned) : "") + '</span></div>' +
        (item.status === "in_progress" ?
          '<button type="button" class="inlineaction primary-action" data-finish-history-visit="' + Number(item.id) +
          '" data-dog-id="' + Number(item.dog_id) + '" data-pet-name="' + esc(item.name) +
          '">Завершить визит</button><div class="visit-action-panel"></div>' : "") +
        '<button type="button" class="inlineaction" data-open-pet="' + Number(item.dog_id) + '">Карточка питомца ↗</button>' +
      '</article>';
    }

    async function bindPage(items) {
      const photoJobs = [];
      items.forEach(function(item) {
        const article = listHost.querySelector('[data-history-visit-id="' + Number(item.id) + '"]');
        if (!article) return;

        bindStartTimeEditorButtons(article, function(){return renderVisits();});
        bindEndTimeEditorButtons(article, function(){return renderVisits();});
        bindVisitPhotoUpload(article, function(){return renderVisits();});

        const priceButton = article.querySelector("[data-edit-visit-price]");
        if (priceButton) {
          priceButton.addEventListener("click", async function() {
            const currentTotal = String(item.procedures || "").split(";").reduce(function(sum, entry) {
              const separator = entry.lastIndexOf(":");
              const amountText = separator >= 0
                ? entry.slice(separator + 1).replace("₽", "").trim().replace(",", ".")
                : "";
              const amount = Number(amountText);
              return sum + (Number.isFinite(amount) ? amount : 0);
            }, 0);
            const answer = window.prompt("Новая итоговая стоимость визита, ₽", currentTotal.toFixed(2).replace(".00", ""));
            if (answer === null) return;
            const newTotal = Number(String(answer).replace(",", "."));
            if (!Number.isFinite(newTotal) || newTotal < 0 || newTotal > 100000) {
              showError(new Error("Укажи сумму от 0 до 100 000 ₽."));
              return;
            }
            priceButton.disabled = true;
            try {
              await api("/api/appointments/" + Number(item.id) + "/price", {
                method:"PUT",
                body:JSON.stringify({total:newTotal})
              });
              await renderVisits();
            } catch(error) {
              showError(error);
              priceButton.disabled = false;
            }
          });
        }

        const detailButton = article.querySelector("[data-toggle-history-detail]");
        if (detailButton) {
          detailButton.addEventListener("click", function() {
            const panel = article.querySelector("#history-visit-detail-" + Number(item.id));
            if (!panel) return;
            const opening = panel.hidden;
            if (opening) panel.innerHTML = visitDetailsHtml(item);
            panel.hidden = !opening;
            detailButton.setAttribute("aria-expanded", String(opening));
            detailButton.textContent = opening ? "Скрыть подробности ↑" : "Услуги и сумма ↓";
          });
        }

        const finishButton = article.querySelector("[data-finish-history-visit]");
        if (finishButton) {
          finishButton.addEventListener("click", function() {
            const panel = article.querySelector(".visit-action-panel");
            if (!panel) return;
            openVisitFinishForm(
              Number(item.id),
              Number(item.dog_id),
              item.name || "Питомец",
              panel,
              function(){return renderVisits();}
            ).catch(showError);
          });
        }

        const petButton = article.querySelector("[data-open-pet]");
        if (petButton) {
          petButton.addEventListener("click", function() {
            renderPet(Number(item.dog_id)).catch(showError);
          });
        }

        (item.photos || []).forEach(function(photo) {
          photoJobs.push(loadPrivatePhotoWhenVisible(
            article.querySelector('[data-visit-photo="' + Number(photo.id) + '"]'),
            photo.id,
            "visit"
          ));
        });
      });
      await Promise.all(photoJobs);
    }

    async function loadPage(reset) {
      if (loading) return;
      loading = true;
      const moreButton = document.getElementById("visits-load-more");
      if (moreButton) {
        moreButton.disabled = true;
        moreButton.textContent = "Загружаю…";
      }
      if (reset) {
        offset = 0;
        total = 0;
        listHost.innerHTML = '<div class="loading">Загружаю визиты…</div>';
      }
      const params = new URLSearchParams({
        limit:String(pageSize),
        offset:String(offset),
        q:visitsSearchQuery,
        status:visitsStatusFilter,
        month:visitsMonthFilter
      });
      try {
        const page = await api("/api/visits?" + params.toString());
        const items = page.visits || [];
        total = Number(page.total || 0);
        countHost.textContent = total + " визитов";
        if (reset) listHost.innerHTML = "";
        if (items.length) {
          listHost.insertAdjacentHTML("beforeend", items.map(visitCardHtml).join(""));
          offset += items.length;
          await bindPage(items);
        }
        if (!items.length && offset === 0) {
          listHost.innerHTML = '<div class="empty">' +
            (visitsSearchQuery ? "По этому запросу визитов не найдено." : "Визитов за выбранный период нет.") +
          '</div>';
        }
        moreSlot.innerHTML = page.hasMore
          ? '<button type="button" class="btn secondary full" id="visits-load-more">Загрузить ещё</button>'
          : "";
        const nextButton = document.getElementById("visits-load-more");
        if (nextButton) nextButton.addEventListener("click", function(){loadPage(false).catch(showError);});
      } catch(error) {
        if (reset) listHost.innerHTML = "";
        showError(error);
        moreSlot.innerHTML = '<button type="button" class="btn secondary full" id="visits-load-more">Повторить загрузку</button>';
        const retryButton = document.getElementById("visits-load-more");
        if (retryButton) retryButton.addEventListener("click", function(){loadPage(offset === 0).catch(showError);});
      } finally {
        loading = false;
      }
    }

    async function applyFilters() {
      visitsSearchQuery = searchInput.value.trim();
      visitsStatusFilter = statusSelect.value;
      visitsMonthFilter = monthSelect.value;
      await loadPage(true);
    }
    searchButton.addEventListener("click", function(){applyFilters().catch(showError);});
    searchInput.addEventListener("keydown", function(event) {
      if (event.key === "Enter") applyFilters().catch(showError);
    });
    statusSelect.addEventListener("change", function(){applyFilters().catch(showError);});
    monthSelect.addEventListener("change", function(){applyFilters().catch(showError);});

    await loadPage(true);
  }

  async function renderEarnings() {
    currentScreen = "earnings";
    setHead("Заработок","Учёт услуг и начислений");
    content.innerHTML = '<div class="loading">Загружаю заработок…</div>';
    const data = await api("/api/earnings?range=" + encodeURIComponent(earningsRange) +
      "&year=" + encodeURIComponent(earningsYear) + "&month=" + encodeURIComponent(earningsMonth));
    const entries = data.entries || [];
    const moscowToday = moscowISODate();
    const currentYear = Number(moscowToday.slice(0,4));
    const currentMonth = Number(moscowToday.slice(5,7));
    const isCurrentEarningsMonth = earningsYear === currentYear &&
      earningsMonth === currentMonth;
    const showYearBreakdown = earningsRange === "year";
    const showMonthEntries = !showYearBreakdown && isCurrentEarningsMonth;
    const monthNames = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];

    let yearBreakdownHtml = "";
    if (showYearBreakdown) {
      const monthTotals = Object.create(null);
      (data.months || []).forEach(function(item) {
        monthTotals[Number(item.month)] = Number(item.totalEarned || 0);
      });
      const monthsToShow = earningsYear === currentYear ? currentMonth : 12;
      yearBreakdownHtml =
        '<div class="sectionhead"><h2>По месяцам</h2></div>' +
        '<div>' + Array.from({length:monthsToShow},function(_,index) {
          const monthNumber = index + 1;
          const amount = monthTotals[monthNumber] || 0;
          return '<button type="button" class="earningrow" data-open-earnings-month="' + monthNumber + '" style="width:100%;text-align:left;background:transparent;border-left:0;border-right:0;border-top:0;color:inherit;font:inherit;cursor:pointer">' +
            '<span class="earningname">' + monthNames[index] + '</span><span class="earningamount">' + money(amount) + '</span>' +
          '</button>';
        }).join("") + '</div>';
    }

    content.innerHTML =
      '<div class="periods" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
        '<label class="field" style="flex:1;min-width:120px"><span>Год</span><select id="earnings-year">' +
          Array.from({length: Math.max(1, currentYear - 2026 + 1)}, function(_,i){ return currentYear - i; }).map(function(y){ return '<option value="' + y + '"' + (y===earningsYear?' selected':'') + '>' + y + '</option>'; }).join("") +
        '</select></label>' +
        '<label class="field" style="flex:1;min-width:140px"><span>Месяц</span><select id="earnings-month">' +
          monthNames.map(function(name,i){ return '<option value="' + (i+1) + '"' + (i+1===earningsMonth?' selected':'') + '>' + name + '</option>'; }).join("") +
        '</select></label>' +
      '</div>' +
      '<div class="periods">' +
        '<button class="pill ' + (earningsRange==="month"?"active":"") + '" data-range="month">Весь месяц</button>' +
        '<button class="pill ' + (earningsRange==="year"?"active":"") + '" data-range="year">Весь год</button>' +
        (isCurrentEarningsMonth
          ? '<button class="pill ' + (earningsRange==="first-half"?"active":"") + '" data-range="first-half">1–15</button>' +
            '<button class="pill ' + (earningsRange==="second-half"?"active":"") + '" data-range="second-half">16–' + new Date(earningsYear,earningsMonth,0).getDate() + '</button>'
          : '') +
      '</div>' +
      '<section class="hero"><div class="eyebrow">Твой заработок</div><div class="money">' + money(data.totalEarned) + '</div><div class="smallmuted">' + (showMonthEntries ? Number(data.count || 0) + ' услуг · ' : '') + esc(data.periodLabel || "") + '</div></section>' +
      (showYearBreakdown
        ? yearBreakdownHtml
        : showMonthEntries
          ? '<div class="sectionhead"><h2>Услуги</h2><span class="count">' + entries.length + (entries.length===500?"+":"") + '</span></div>' +
            (entries.length ? '<div>' + entries.map(function(item){
              const canEditManual = item.source === "plus" && !item.appointment_id;
              return '<div class="earningrow"><div style="min-width:0"><div class="earningname">' + esc(item.description) + '</div><div class="earningdate">' + esc(dateText(item.service_date)) + ' · ' + Number(item.rate || 0) + '%</div>' +
                (canEditManual ? '<div class="earning-actions" style="display:flex;gap:8px;margin-top:6px"><button type="button" class="inlineaction" data-edit-manual-entry="' + Number(item.id) + '">Изменить</button><button type="button" class="inlineaction" data-delete-manual-entry="' + Number(item.id) + '" style="color:#8b3434">Удалить</button></div>' +
                '<form data-manual-entry-form="' + Number(item.id) + '" style="display:none;gap:8px;flex-direction:column;margin-top:8px"><input name="description" maxlength="120" required value="' + esc(item.description) + '" aria-label="Название услуги"><input name="amount" type="number" min="0" max="100000" step="0.01" required value="' + Number(item.amount || 0) + '" aria-label="Стоимость услуги"><div style="display:flex;gap:8px"><button type="submit" class="btn">Сохранить</button><button type="button" class="btn secondary" data-cancel-manual-entry="' + Number(item.id) + '">Отмена</button></div><div class="appointment-form-error" data-manual-entry-error style="display:none"></div></form>' : '') +
                '</div><div><div class="earningamount">' + money(item.earned) + '</div><div class="earningbase">из ' + money(item.amount) + '</div></div></div>';
            }).join("") + '</div>' : '<div class="empty">За этот период услуг пока нет</div>')
          : '');

    content.querySelectorAll("[data-edit-manual-entry]").forEach(function(button) {
      button.addEventListener("click",function() {
        const form = content.querySelector('[data-manual-entry-form="' + Number(button.dataset.editManualEntry) + '"]');
        if (form) form.style.display = form.style.display === "none" ? "flex" : "none";
      });
    });
    content.querySelectorAll("[data-cancel-manual-entry]").forEach(function(button) {
      button.addEventListener("click",function() {
        const form = content.querySelector('[data-manual-entry-form="' + Number(button.dataset.cancelManualEntry) + '"]');
        if (form) form.style.display = "none";
      });
    });
    content.querySelectorAll("[data-manual-entry-form]").forEach(function(form) {
      form.addEventListener("submit",async function(event) {
        event.preventDefault();
        const id = Number(form.dataset.manualEntryForm);
        const description = String(form.elements.description.value || "").trim();
        const amount = Number(form.elements.amount.value);
        const errorBox = form.querySelector("[data-manual-entry-error]");
        const save = form.querySelector('button[type="submit"]');
        if (!description || !Number.isFinite(amount) || amount < 0 || amount > 100000) {
          errorBox.textContent = "Проверь название и сумму услуги.";
          errorBox.style.display = "block";
          return;
        }
        save.disabled = true;
        try {
          await api("/api/earnings/manual/" + id,{method:"PUT",body:JSON.stringify({description,amount})});
          await renderEarnings();
        } catch(error) {
          errorBox.textContent = error.message || "Не удалось изменить услугу.";
          errorBox.style.display = "block";
          save.disabled = false;
        }
      });
    });
    content.querySelectorAll("[data-delete-manual-entry]").forEach(function(button) {
      button.addEventListener("click",async function() {
        const id = Number(button.dataset.deleteManualEntry);
        if (!window.confirm("Удалить эту услугу без записи?")) return;
        button.disabled = true;
        try {
          await api("/api/earnings/manual/" + id,{method:"DELETE"});
          await renderEarnings();
        } catch(error) {
          showError(error);
          button.disabled = false;
        }
      });
    });

    content.querySelectorAll("[data-open-earnings-month]").forEach(function(button) {
      button.addEventListener("click",function() {
        earningsMonth = Number(button.dataset.openEarningsMonth);
        earningsRange = "month";
        renderEarnings().catch(showError);
      });
    });
    const yearSelect = content.querySelector("#earnings-year");
    const monthSelect = content.querySelector("#earnings-month");
    yearSelect.addEventListener("change", function(){
      earningsYear = Number(yearSelect.value);
      if (earningsYear === currentYear && earningsMonth > currentMonth) earningsMonth = currentMonth;
      if (earningsRange === "first-half" || earningsRange === "second-half") earningsRange = "month";
      renderEarnings().catch(showError);
    });
    monthSelect.addEventListener("change", function(){
      earningsMonth = Number(monthSelect.value);
      if (earningsRange === "first-half" || earningsRange === "second-half") earningsRange = "month";
      renderEarnings().catch(showError);
    });
    content.querySelectorAll("[data-range]").forEach(function(button){
      button.addEventListener("click",function(){
        earningsRange = button.dataset.range;
        renderEarnings().catch(showError);
      });
    });
  }

  async function renderServiceTimes() {
    currentScreen = "service-times";
    setHead("Время услуг", "Средняя длительность по породам и услугам");
    content.innerHTML = '<div class="loading">Считаю среднее время по завершённым визитам…</div>';
    const data = await api("/api/service-time-stats");
    const stats = data.stats || [];

    function rowsHtml(query) {
      const needle = String(query || "").trim().toLocaleLowerCase("ru-RU");
      const filtered = stats.filter(function(item) {
        return !needle || (String(item.breed || "") + " " + String(item.service || ""))
          .toLocaleLowerCase("ru-RU").includes(needle);
      });
      if (!filtered.length) {
        return '<div class="empty">' +
          (stats.length ? 'По этому запросу ничего не найдено.' : 'Пока нет завершённых визитов с указанной породой, услугой и временем.') +
          '</div>';
      }
      return filtered.map(function(item) {
        return '<article class="history-card">' +
          '<div class="history-top"><div class="history-name">' + esc(item.breed) + ' — ' + esc(item.service) + '</div>' +
          '<div class="history-time">' + esc(formatDuration(item.averageMinutes)) + '</div></div>' +
          '</article>';
      }).join("");
    }

    content.innerHTML =
      '<div class="searchbar"><input id="service-time-search" type="search" placeholder="Найти породу или услугу" autocomplete="off"></div>' +
      '<div id="service-time-list">' + rowsHtml("") + '</div>';

    const search = document.getElementById("service-time-search");
    const list = document.getElementById("service-time-list");
    search.value = serviceTimeQuery;
    search.addEventListener("input", function() {
      serviceTimeQuery = search.value;
      list.innerHTML = rowsHtml(serviceTimeQuery);
    });
  }

  async function navigate(screen) {
    currentScreen = screen;
    clearObjectUrls();
    try {
      if(screen==="today") await renderToday();
      else if(screen==="calendar") await renderCalendar();
      else if(screen==="pets") await renderPets();
      else if(screen==="visits") await renderVisits();
      else if(screen==="earnings") await renderEarnings();
       else if(screen==="service-times") await renderServiceTimes();
    } catch(error){showError(error);}
  }
  document.querySelectorAll(".tab").forEach(function(button){
    button.addEventListener("click",function(){navigate(button.dataset.screen);});
  });
  if (!sessionToken) {
    renderLogin();
    return;
  }
  document.body.classList.remove("logged-out");
  navigate("today");
})();
</script>
</body>
</html>`;
