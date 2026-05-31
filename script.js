//your JS code here. If required.
const changeBtn = document.getElementById("change_button");
const resetBtn = document.getElementById("reset_button");

function clearColors() {
    const cells = document.querySelectorAll(".grid-item");
    cells.forEach(cell => {
        cell.style.backgroundColor = "transparent";
    });
}

changeBtn.addEventListener("click", () => {
    clearColors();

    const blockId = document.getElementById("block_id").value;
    const colour = document.getElementById("colour_id").value;

    const block = document.getElementById(blockId);

    if (block) {
        block.style.backgroundColor = colour;
    }
});

resetBtn.addEventListener("click", () => {
    clearColors();
});