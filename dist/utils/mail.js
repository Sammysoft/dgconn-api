"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyEmailTemplate = void 0;
const currentYear = new Date().getFullYear();
const verifyEmailTemplate = (name, otpCode) => {
    const template = `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&display=swap"
        rel="stylesheet">
</head>

<body
    style='background-color: #2028c1ff; height: fit-content; padding: 30px; font-family: Merriweather; width: 100%;'>
    <div style="border-radius: 10px; background-color: #F8F7F2; padding: 40px;">
        <div
            style="display: flex; flex-direction: row; align-items: flex-end; justify-content: right; height: fit-content">
            <img src="https://res.cloudinary.com/dnh4ue4jr/image/upload/v1762816901/logo_gmkjvi.svg"
                alt="logo" style="height: 150px; width: 200px; object-fit: contain; " />
        </div>
        <div>
            <h3>Hello ${name}</h3>
            <h2>
                Authenticate your account
            </h2>
            <p>
                Welcome Onboard, thank you for signing up with DGConn! To complete your registration please verify your
                email address.<br /><br />

            </p>
            <p>
                Enter the following OTP code to verify your email address:
            </p>
            <div style="width: 100%; display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: center;
            font-size: 3rem;">
                        ${otpCode}
            </div>
            <p>Regards,</p>
            <p>DGConn Team</p>
        </div>

    </div>
    <div style="font-family:  Merriweather; text-align: center; justify-content: center; align-items: center; color: #f2f2f2">
    <p style="color: #f2f2f2">
        For any feedbacks or enquiries, get in touch with us at:<br /><span
            style="color:#186454; font-weight: bold;">dgconnconnect@gmail.com</span>
    </p><br />
    <p style="color: #f2f2f2">
        Copyrights &copy; DGConn, ${currentYear}. All rights reserved.
    </p>
</div>

</body>

</html>`;
    return template;
};
exports.verifyEmailTemplate = verifyEmailTemplate;
