input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Heart)
    DFPlayerPro.MP3_control(DFPlayerPro.ControlType.playPause)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.SmallHeart)
    DFPlayerPro.MP3_control(DFPlayerPro.ControlType.playPause)
})
let booted = 0
let neueLautstärke = 20
let aktuelleLautstärke = 20
basic.pause(500)
DFPlayerPro.MP3_setSerial(SerialPin.P15, SerialPin.P1)
basic.pause(1000)
DFPlayerPro.MP3_setVol(20)
booted = 1
basic.forever(function () {
    if (booted == 1) {
        neueLautstärke = Math.round(Math.map(pins.analogReadPin(AnalogPin.P0), 0, 1023, 0, 30))
        if (neueLautstärke != aktuelleLautstärke) {
            aktuelleLautstärke = neueLautstärke
            DFPlayerPro.MP3_setVol(aktuelleLautstärke)
            basic.showNumber(aktuelleLautstärke)
            basic.pause(200)
        }
    }
    basic.pause(500)
})
