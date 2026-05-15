import React, { Fragment, useEffect, useState } from "react";
import AuthImage from "../../Assets/Images/Auth/authenticate.png";
import universallogo from "../../Assets/Images/Auth/cengagefullnamelogoinsvg.svg";
import TypingEffect from "./AnimatedText";
import { useParams } from "react-router-dom";
import { COMMON_API_PUT_FUNCTION } from "../../utils/Services/apifunction";
import { APPROVE_CONTACT } from "../../utils/Services/apiroutes";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import { toast } from "react-toastify";

const ApproveSection = () => {
  const [loading, setloading] = useState({
    loading: true,
    message: "....................................",
  });
  const params = useParams();

  useEffect(() => {
    if (params?.id) {
      (async () => {
        try {
          setloading({
            loading: true,
          });
          const result = await COMMON_API_PUT_FUNCTION({
            UrlPath: `${APPROVE_CONTACT}/${params?.id}`,
          });
          setloading({
            loading: false,
            message: result?.res?.message,
          });
        } catch (err) {
          toast.error("Sorry, we couldn't approve your request.");
          setloading({
            loading: false,
            message: "Sorry, we couldn't approve your request.",
            error: true,
          });
        }
      })();
    }
  }, [params]);
  return (
    <Fragment>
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
                    {loading?.loading ? (
                      <Typography variant="h2">
                        {loading ? (
                          <Skeleton
                            sx={{ bgcolor: "#CDDEFF" }}
                            className="w-[30vw] text-[#292F7C] bg-[#292F7C]"
                          />
                        ) : (
                          "h2"
                        )}
                      </Typography>
                    ) : (
                      loading?.message
                    )}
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
    </Fragment>
  );
};

export default ApproveSection;
