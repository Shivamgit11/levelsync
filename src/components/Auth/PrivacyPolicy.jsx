import React from "react";
import AuthImage from "../../Assets/Images/Auth/authenticate.png";

const PrivacyPolicy = () => {
  return (
    <div
      className="flex justify-center  min-h-screen bg-gray-100"
      style={{
        backgroundImage: `url(${AuthImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-[800px] text-justify leading-relaxed shadow-md p-6 bg-white rounded">
        <h2 className="text-center text-xl font-bold mb-4">
          Employee Privacy Statement
        </h2>
        <p>
          We at Cengage India are deeply committed to protecting the privacy of
          our employees, including prospective employees and ex-employees. The
          personal information we collect from you includes:
        </p>
        <ul className="list-disc ml-5 my-4">
          <li>
            <strong>Identifiers:</strong> Information that allows us to identify
            you and communicate with you, such as your name, mailing address,
            telephone numbers, email address, and other contact information.
          </li>
          <li>
            <strong>Communication Information:</strong> This includes the
            content of emails, text messages, chats, or other communications, as
            well as call logs and chat logs.
          </li>
          <li>
            <strong>Commercial Information:</strong> This includes personal
            information we collect in relation to your registration and
            attendance at a Cengage event, such as payment information,
            information about your travel and lodging, dietary restrictions,
            visa/passport information (if required), and accessibility
            information that you provide to us.
          </li>
          <li>
            <strong>Location Information:</strong> Information captured through
            SAMS during business hours may be used by the organization for
            recording your attendance and other business purposes.
          </li>
        </ul>
        <p>
          The use and sharing of personal information by Cengage shall strictly
          comply with the company’s privacy policy and will not be shared with
          third parties without your prior consent unless required by law. Our
          websites and apps may also enable you to interact with us and others
          via integrated social media tools or “plug-ins.” Your interactions
          with third-party companies and the use of their features are governed
          by the privacy policies of those companies.
        </p>

        <h3 className="text-center text-lg font-bold mt-6 mb-4">
          Information Security
        </h3>
        <p>
          We use physical, technical, organizational, and administrative
          safeguards to help protect your personal information against
          unauthorized or unlawful processing, as well as against accidental
          loss, damage, or destruction.
        </p>

        <h3 className="text-center text-lg font-bold mt-6 mb-4">
          Retention of Data
        </h3>
        <p>
          We will retain your personal information in accordance with our
          retention policies for as long as is reasonably necessary to
          accomplish the purpose for which the information was collected or for
          the period that may be required or permitted by law, such as for
          business, legal, accounting, or reporting requirements.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
