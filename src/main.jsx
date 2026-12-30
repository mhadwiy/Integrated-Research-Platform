import "./style.css";
const app=document.createElement("script");
app.type="module";
app.src="/assets/irp.bundle.js";
app.onerror=()=>{const root=document.getElementById("root");if(root)root.innerHTML="<main style=\"font:14px system-ui;padding:32px\"><h1>IRP belum dapat dimuat</h1><p>Berkas aplikasi gagal dimuat. Muat ulang halaman atau hubungi administrator.</p></main>";};
document.body.appendChild(app);
