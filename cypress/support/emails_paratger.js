let emails = {
  adminEmail: '',
  mandataireEmail: ''
};

export function setAdminEmail(email) {
  emails.adminEmail = email;
}

export function getAdminEmail() {
  return emails.adminEmail;
}

export function setMandataireEmail(email) {
  emails.mandataireEmail = email;
}

export function getMandataireEmail() {
  return emails.mandataireEmail;
}