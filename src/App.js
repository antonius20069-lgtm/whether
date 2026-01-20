import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
//material
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import moment from "moment/moment";
import "moment/locale/ar";
import { useTranslation } from "react-i18next";

moment.locale("ar");

function App() {
  const { t, i18n } = useTranslation();

  const [mom, setMom] = useState();
  const [e, sete] = useState("ar");
  const [temp, setTemp] = useState({
    number: null,
    decscription: "",
    min: null,
    max: null,
    Icon: null,
  });
  function cli() {
    if (e === "en") {
      sete("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    } else {
      sete("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
    setMom(moment().format("MMMM Do YYYY, h:mm:ss a"));
  }

  let cancelToken = null;
  useEffect(() => {
    i18n.changeLanguage(e);
    // Make a request for a user with a given ID

    setMom(moment().format("MMMM Do YYYY, h:mm:ss a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=30.033333&lon=31.233334&appid=6e2822508ddf618e22fcfe7275ad70c8",
        {
        cancelToken: new axios.CancelToken((c) => {
    cancelToken = c;
  }),
        },
      )
      .then(function (response) {
        // handle success
        let a = Math.round(response.data.main.temp - 273.15);
        let min = response.data.main.temp_min - 273.15;
        let max = response.data.main.temp_max - 273.15;
        let icon = response.data.weather[0].icon;
        let decscription = response.data.weather[0].description;
        setTemp({
          number: a,
          decscription: decscription,
          min: Math.round(min),
          max: Math.round(max),
          Icon: icon,
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {});

    return () => {
      cancelToken();
    };
  }, []);

  return (
    <div
      className="App"
      style={{
        backgroundColor: "#282c34",
        minHeight: "100vh",
      }}
    >
      <Container
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        maxWidth="sm"
      >
        <div
          dir={e === "en" ? "ltr" : "rtl"}
          style={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              padding: "20px",
              color: "white",
              backgroundColor: "#3c4048",
              borderRadius: "10px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "end",
                justifyContent: "start",
              }}
              dir={e === "en" ? "ltr" : "rtl"}
            >
              <Typography style={{ marginRight: "10px" }} variant="h2">
                {t("cairo")}
              </Typography>
              <Typography variant="h5" style={{ marginRight: "10px" }}>
                {mom}
              </Typography>
            </div>
            <hr style={{ width: "100%" }} />
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  margin: "0px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "start",
                }}
              >
                <Typography variant="h1" style={{ marginRight: "0px" }}>
                  {temp.number}°
                </Typography>
                <Typography variant="h6" style={{ marginRight: "0px" }}>
                  {temp.decscription}
                </Typography>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <h5>
                    {t("min")} : {temp.min}{" "}
                  </h5>
                  <h5>/</h5>
                  <h5>
                    {" "}
                    {t("max")} : {temp.max}{" "}
                  </h5>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <img
                  style={{ width: "200%", height: "auto" }}
                  src={`https://openweathermap.org/img/wn/${temp.Icon}@2x.png`}
                  alt="Weather Icon"
                />
              </div>
            </div>
          </div>
          <div
            dir="rtl"
            style={{
              display: "flex",
              justifyContent: "end",
              width: "100%",
              textAlign: "right",
              marginTop: "10px",
            }}
          >
            <Button onClick={cli} href="#text-buttons">
              {e === "en" ? "ar" : "en"}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default App;
