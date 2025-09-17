import twillo from "twilio"

// twillo credentials: 
const TWILLO_AUTH_TOKEN = process.env.TWILLO_AUTH_TOKEN
const TWILLO_SERVICE_SID = process.env.TWILLO_SERVICE_SID
const TWILLO_ACC_SID = process.env.TWILLO_ACC_SID

const client = twillo(TWILLO_ACC_SID, TWILLO_AUTH_TOKEN)

export const sendOtpToPhoneNumber = async (phoneNumber) => {
    try {
        console.log(`otp sending to this phone number: ${phoneNumber}`);
        if (!phoneNumber) {
            throw new Error("phoneNumber is required.")
        }

        const response = await client.verify.v2.services(TWILLO_SERVICE_SID).verifications.create({
            to: phoneNumber,
            channel: "sms"
        })
        console.log("this is my otp response:", response);
        // console.log(response);
        return response;
    } catch (error) {
        console.error(error);
        throw new Error("failed to send otp.");
    }
}

export const verifyOtp = async (phoneNumber, otp) => {
    try {
        console.log(`this is my phone number: ${phoneNumber}`);
        console.log(`this is my otp : ${otp}`);
        if (!phoneNumber) {
            throw new Error("phoneNumber is required.")
        }

        const response = await client.verify.v2.services(TWILLO_SERVICE_SID).verificationChecks.create({
            to: phoneNumber,
            code: otp
        })
        console.log("this is my otp response: ", response);
        return response;
    } catch (error) {
        console.error(error);
        throw new Error("otp is failed.");
    }
}
// export default { sendOtpToPhoneNumber, verifyOtp }