const encodedEmail = "YW5uZW1hZGVsZWluZS5waXJvbm5ldEBnbWFpbC5jb20=";
const encodedAddress = "UnVlIENhYmlhdSAxMiAtIDE0NDAgQnJhaW5lLUxlLUNoYXRlYXU=";
const encodedPhone = "KzMyNDc1NDU5NzYw"

  // Decode the email in the browser
  const email = atob(encodedEmail);

  // Insert into the page
  const link = document.getElementById("emailLink");
  link.href = "mailto:" + email;
  link.textContent = email;


    // Decode the phone in the browser
  const phone = atob(encodedPhone);

  // Insert into the page
  const plainLink = document.getElementById("phoneLink");
  plainLink.href = "tel:" + phone;
  plainLink.textContent = phone;

  
      // Decode the address in the browser
  const address = atob(encodedAddress);
  const addr = document.getElementById("address");
  addr.innerText = address
