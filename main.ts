let set_hand_to = 0
input.onGesture(Gesture.Shake, function () {
    set_hand_to = randint(1, 3)
    if ((0 as any) == (1 as any)) {
        basic.showLeds(`
            . # # # .
            . # # # .
            . # # # .
            . # # # .
            . # # # .
            `)
        music.playSoundEffect(music.createSoundEffect(
        WaveShape.Sine,
        5000,
        0,
        255,
        0,
        500,
        SoundExpressionEffect.None,
        InterpolationCurve.Linear
        ), SoundExpressionPlayMode.UntilDone)
    } else if ((0 as any) == (2 as any)) {
        basic.showLeds(`
            # # . . .
            . # . # #
            . . # # #
            . # . # #
            # . . . .
            `)
        music.playSoundEffect(music.createSoundEffect(WaveShape.Noise, 500, 499, 255, 0, 750, SoundExpressionEffect.None, InterpolationCurve.Linear), SoundExpressionPlayMode.UntilDone)
    } else if ((0 as any) == (3 as any)) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            # # # # #
            # # # # #
            `)
        music.playSoundEffect(music.createSoundEffect(
        WaveShape.Sine,
        200,
        600,
        255,
        0,
        150,
        SoundExpressionEffect.None,
        InterpolationCurve.Linear
        ), SoundExpressionPlayMode.UntilDone)
    } else {
    	
    }
})
