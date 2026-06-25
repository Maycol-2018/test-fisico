export const generatePassword = (length: number) => {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let password = "";
  let hasUppercase = false;
  let hasLowercase = false;
  let hasSymbol = false;

  while (
    password.length < length ||
    !hasUppercase ||
    !hasLowercase ||
    !hasSymbol
  ) {
    const char = charset.charAt(Math.floor(Math.random() * charset.length));
    password += char;

    if (/[A-Z]/.test(char)) {
      hasUppercase = true;
    } else if (/[a-z]/.test(char)) {
      hasLowercase = true;
    } else if (/[^a-zA-Z0-9]/.test(char)) {
      hasSymbol = true;
    }
  }

  return password;
};
export const handleChangeEmail = (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  if (event.target.value === " " || event.target.value.includes(" "))
    return (event.target.value = event.target.value.replace(" ", ""));
  event.target.value = event.target.value.toLowerCase();
};

export const handleChangePassword = (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  if (event.target.value === " " || event.target.value.includes(" "))
    return (event.target.value = event.target.value.replace(" ", ""));
};
