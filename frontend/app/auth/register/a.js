const test = async () => {
  const data = await fetch("https://svcdev.doctutorials.com/studentv2", {
    method: "POST",
    body: JSON.stringify({
      gatewayRequest: {
        request: {
          countryCode: 91,
          mobileNumber: "9493011042",
          email: "dmthota36@gmail.com",
          otpToken: "put it here",
        },
      },
    }),
  });
  const d = await data.json();
  console.log(d.gatewayResponse?.status.isSuccess);
};
test();
