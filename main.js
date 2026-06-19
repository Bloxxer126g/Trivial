const JoinBox = document.getElementById("JoinBox");
const JoinBtn = document.getElementById("Join");
const HostBtn = document.getElementById("Create");

JoinBtn.addEventListener("click", event => {
    window.open("/play/?type=play&id="+JoinBox.value);
})

HostBtn.addEventListener("click", event => {
    window.open("/play/?type=host&id=0");
})