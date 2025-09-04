(function() {
    fetch("https://yourserver.com/status.json?site={{ shop.domain }}", {cache: "no-store"})
        .then(r => r.json())
        .then(data => {
            if (data.status === "unpaid") {
                document.body.innerHTML = `
                    <div style="display:flex;align-items:center;justify-content:center;
                                height:100vh;width:100%;background:#000;color:#fff;
                                font-family:sans-serif;text-align:center;padding:20px;">
                        <div>
                            <h1 style="font-size:28px;margin-bottom:12px;">Website Locked</h1>
                            <p>${data.message}</p>
                            <p><a href="${data.contact}" style="color:#0af;text-decoration:underline;">Contact</a></p>
                        </div>
                    </div>`;
            }
        })
        .catch(e => console.error("Lock script error:", e));
})();
