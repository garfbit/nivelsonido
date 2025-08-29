basic.forever(function () {
    basic.showNumber(input.soundLevel())
    if (input.soundLevel() > 0) {
        pins.digitalWritePin(DigitalPin.P0, 0)
    } else {
        pins.digitalWritePin(DigitalPin.P0, 1)
    }
})
