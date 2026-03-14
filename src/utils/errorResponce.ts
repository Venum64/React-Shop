export function errorResponce(error: any, type?: string) {
  let data = error.response.data;

  const errText = [];

  if (type == "login") {
    errText.push(data.detail);
  }

  for (const key in data) {
    console.log(data[key]);

    data[key].forEach((val: string) => {
      errText.push(val);
    });
  }

  return errText;
}
