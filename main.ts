player.onChat("hottub", function (num1) {
    blocks.fill(
    AIR,
    pos(0, -2, 0),
    pos(num1, -2, num1),
    FillOperation.Replace
    )
    blocks.fill(
    SOUL_SAND,
    pos(0, -2, 0),
    pos(num1, -2, num1),
    FillOperation.Replace
    )
    blocks.fill(
    WATER,
    pos(0, -1, 0),
    pos(num1, -1, num1),
    FillOperation.Replace
    )
})
