input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    pins.servoWritePin(AnalogPin.P3, 93)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    pins.servoWritePin(AnalogPin.P3, 3)
})
function schranke_zu () {
    pins.servoWritePin(AnalogPin.P3, 93)
}
function schranke_auf () {
    pins.servoWritePin(AnalogPin.P3, 3)
}
let distance = 0
pins.servoWritePin(AnalogPin.P3, 93)
basic.showIcon(IconNames.Surprised)
basic.forever(function () {
    // Schritt 1: Messung ankündigen (LED rot)
    basic.setLedColor(0xff0000)
    // Kurze Pause vor der nächsten Messung
    basic.pause(500)
    // Schritt 2: TRIG vorbereiten
    pins.digitalWritePin(DigitalPin.C17, 0)
    control.waitMicros(2)
    // Schritt 3: Ultraschallimpuls auslösen (10 µs HIGH)
    pins.digitalWritePin(DigitalPin.C17, 1)
    control.waitMicros(10)
    distance = Math.idiv(34 * pins.pulseIn(DigitalPin.C16, PulseValue.High), 2000)
    // Schritt 6: Ergebnis anzeigen
    basic.setLedColor(0x00ff00)
    basic.showNumber(Math.round(distance))
    if (Math.round(distance) < 4 && Math.round(distance) > 0) {
        schranke_auf()
    } else {
        schranke_zu()
    }
    // Kurze Pause vor der nächsten Messung
    basic.pause(500)
})
