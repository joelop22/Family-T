// Prevent demo forms from collecting credentials or creating false orders.
for(const id of ['go-to-checkout','account-btn']){document.getElementById(id)?.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();alert(id==='go-to-checkout'?'Checkout is not enabled. Your cart remains saved.':'Customer accounts are not enabled yet.');},true)}
for(const id of ['checkout-form','login-form','signup-form']){document.getElementById(id)?.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();},true)}
