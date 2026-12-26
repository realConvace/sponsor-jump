const captions = {
  video:"Example video timeline", undo:"Undo in the popup",
  edit:"Editing a detected promotion", settings:"Playback and detection settings"
};
const options = document.querySelectorAll(".options button");
for(const option of options) option.addEventListener("click",()=>{
  const key=option.dataset.screen;
  for(const button of options)button.setAttribute("aria-pressed",String(option===button));
  const screen=document.getElementById("screen");
  screen.alt=document.getElementById("caption").textContent=captions[key];
  screen.src=key+".png";
});
