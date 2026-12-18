const contact = {
  firstName: "Luu Danh Anh",
  lastName: "Vu",
  fullName: "Luu Danh Anh Vu",
  title: "Enterprise Sales Director, ERP - APAC Sales",
  company: "Azentio Software Orion Private Limited",
  phone: "+84983983980",
  email: "vu.luu@azentio.com",
  address: "Office #503, Spaces Clarke Quay, 4th to 6th Floor, 21 Merchant Road, 58267 Singapore"
};

const saveButton = document.querySelector("#saveContact");
const toast = document.querySelector("#toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeVCard(value = "") {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function downloadContact() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(contact.lastName)};${escapeVCard(contact.firstName)};;;`,
    `FN:${escapeVCard(contact.fullName)}`,
    `ORG:${escapeVCard(contact.company)}`,
    `TITLE:${escapeVCard(contact.title)}`,
    `TEL;TYPE=CELL,VOICE:${contact.phone}`,
    `EMAIL;TYPE=INTERNET:${contact.email}`,
    `ADR;TYPE=WORK:;;${escapeVCard(contact.address)};;;;`,
    "END:VCARD"
  ];

  const blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Luu-Danh-Anh-Vu-Azentio.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Contact file is ready to save.");
}

saveButton.addEventListener("click", downloadContact);
