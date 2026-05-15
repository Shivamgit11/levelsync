import React, { Fragment, useEffect, useState } from "react";
import AuthImage from "../../Assets/Images/Auth/authenticate.png";
import universallogo from "../../Assets/Images/Auth/cengagefullnamelogoinsvg.svg";
import TypingEffect from "./AnimatedText";
import Button from "../../components/Common/Buttons/Default";
import { useParams } from "react-router-dom";
import { COMMON_API_PUT_FUNCTION } from "../../utils/Services/apifunction";
import { toast } from "react-toastify";

const Unsubscribe = () => {
  const [loading, setloading] = useState(false);
  const [formdata, setformdata] = useState();

  const UnsubscribeHandler = async (e) => {
    e.preventDefault();
    try {
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: `unsubscribe-contact/${formdata?.value}`,
      });
      if (result?.res) {
        toast.success(result?.res?.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Fragment>
      <div>
        <main className="bg-white c3jt4">
          <div className="flex c4ijw">
            <div className="c52db c3ff8">
              <div className="flex cbz56 cfwm1 chmlm crszu">
                <div className="cy6kd">
                  <div className="flex items-center cmgwo clpyc cj3hv ciqso c9r0z">
                    <a className="block">
                      <div
                        style={{
                          backgroundImage: `url(${universallogo})`,

                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          backgroundRepeat: "no-repeat",

                          height: "70px",
                          width: "180px",
                        }}
                      ></div>
                    </a>
                  </div>
                </div>
                <div className=" cofxq  c9r0z c0ycj text-[16px] ">
                  <div className="type-wrap ">
                    <span
                      className={`${
                        loading?.error ? "text-red-500" : "text-[#292F7C]"
                      } `}
                    >
                      <form onSubmit={UnsubscribeHandler}>
                        <div className="flex flex-col items-center justify-center gap-4">
                          <div className="flex items-center gap-2">
                            <div className="relative">
                              <input
                                type="text"
                                placeholder="Please enter your mail"
                                className="contactsearchiconofrext bg-[#A3A1A4] text_white_imp w-[350px] p-2 rounded"
                                style={{
                                  color: "#ffffff",
                                }}
                                value={formdata?.value}
                                onChange={(e) =>
                                  setformdata((prev) => ({
                                    ...prev,
                                    value: e.target.value,
                                  }))
                                }
                              />
                            </div>
                            <div>
                              <Button
                                type="submit"
                                text="Unsubscribe"
                                // click={handleComposeEmail}
                              />
                            </div>
                          </div>
                        </div>
                      </form>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="hiddenvalue c52db c108j csmh2 csp9v cke32 cvqv9 relative"
              aria-hidden="true"
            >
              <div
                className=""
                style={{
                  backgroundImage: `url(${AuthImage})`,

                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  width: "50vw",
                  height: "100vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  // transform: "scaleX(-1)",
                }}
              >
                <div className="absolute  text-white left-10">
                  <TypingEffect />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Fragment>
  );
};

export default Unsubscribe;
