radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        movement_possible = 0
        basic.showString("Go!")
        if (movement_possible == 0) {
            sprite = game.createSprite(2, 2)
        }
    }
})
input.onPinTouchEvent(TouchPin.P1, input.buttonEventDown(), function () {
    random = randint(0, 1)
    if (random == 0) {
        basic.showString("Hide!")
        radio.sendString("Seek!")
        movement_possible = 0
        role = 0
    } else {
        basic.showString("Seek!")
        radio.sendString("Hide!")
        movement_possible = 1
        role = 1
    }
})
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    if (movement_possible == 0) {
        sprite.move(1)
    }
})
input.onButtonEvent(Button.AB, input.buttonEventClick(), function () {
    if (movement_possible == 0) {
        sprite = game.createSprite(2, 2)
    }
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    if (movement_possible == 0) {
        sprite.turn(Direction.Right, 270)
    }
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "Hide!") {
        basic.showString("Hide!")
        role = 0
        movement_possible = 0
    } else if (receivedString == "Seek!") {
        basic.showString("Seek!")
        role = 1
        movement_possible = 1
    } else if (receivedString == "you lost") {
        basic.showString("You Lost :C")
    }
})
input.onPinTouchEvent(TouchPin.P0, input.buttonEventDown(), function () {
    if (movement_possible == 0) {
        movement_possible = 1
        radio.sendNumber(0)
    }
})
radio.onReceivedValue(function (name, value) {
    if (value == 2 && name == "won") {
        basic.showString("YOU WON !!!")
    }
})
input.onPinTouchEvent(TouchPin.P3, input.buttonEventDown(), function () {
    if (role == 1) {
        if (position_y_p1 == position_y_p2 && position_x_p2 == position_x_p1) {
            basic.showString("YOU WON !!!")
            radio.sendString("you lost")
        } else {
            live += -1
        }
    }
})
let position_x_p1 = 0
let position_x_p2 = 0
let position_y_p2 = 0
let position_y_p1 = 0
let role = 0
let random = 0
let sprite: game.LedSprite = null
let movement_possible = 0
let live = 10
radio.setGroup(64)
radio.sendNumber(1000)
basic.forever(function () {
    if (role == 1) {
        if (game.isRunning()) {
            if (sprite.get(LedSpriteProperty.X) != position_x_p1) {
                position_x_p1 = sprite.get(LedSpriteProperty.X)
            }
        }
    }
})
basic.forever(function () {
    if (role == 1) {
        if (game.isRunning()) {
            if (sprite.get(LedSpriteProperty.X) != position_x_p2) {
                position_x_p2 = sprite.get(LedSpriteProperty.X)
            }
        }
    }
})
basic.forever(function () {
    if (live == 0) {
        basic.showString("You Lost :C")
        radio.sendValue("won", 2)
    }
})
basic.forever(function () {
    if (role == 0) {
        if (game.isRunning()) {
            if (sprite.get(LedSpriteProperty.Y) != position_y_p1) {
                position_y_p1 = sprite.get(LedSpriteProperty.Y)
            }
        }
    }
})
basic.forever(function () {
    if (role == 0) {
        if (game.isRunning()) {
            if (sprite.get(LedSpriteProperty.Y) != position_y_p2) {
                position_y_p2 = sprite.get(LedSpriteProperty.Y)
            }
        }
    }
})
