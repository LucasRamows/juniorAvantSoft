const letterVerification = (palavra: string) => {
  let format = palavra.toLowerCase();
  for (let i = 0; i < format.length; i++) {
    if (format.split(format[i]).length > 2) {
      format = format.replaceAll(format[i], "-");
      console.log("teste", format);
    }
  }
  console.log(format.replaceAll("-", "").length);
  if (format.replaceAll("-", "").length === 0) {
    format = "-";
  } else {
    format = palavra.toLocaleLowerCase().replaceAll("a", "");
  }
  console.log(format);
  return format
};

export default letterVerification;
