const Params = new URLSearchParams(location.search);
let Type = Params.get("type")
let GameID = Params.get("id")

if (Type == "host") {
    console.log("Host");
} else if (Type == "play") {
    console.log("Play");
    console.log(GameID)
}