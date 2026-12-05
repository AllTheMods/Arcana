/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    let colours = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
        'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
    colours.forEach(colour => {
        ATM.replaceInput({ id: `utilitarian:utility/redying/${colour}_stained_glass` }, '#c:glass_blocks/cheap',
            Ingredient.of('#c:glass_blocks/cheap').except(`minecraft:${colour}_stained_glass`))
        ATM.replaceInput({ id: `utilitarian:utility/redying/${colour}_candle` }, '#minecraft:candles',
            Ingredient.of('#minecraft:candles').except('#occultism:candles'))
    })

    ATM.replaceInput({ id: 'utilitarian:utility/logs_to_sticks' }, '#minecraft:logs',
        Ingredient.of('#minecraft:logs').except(['#primalmagick:hallowood_logs', '#primalmagick:moonwood_logs', '#primalmagick:sunwood_logs']))

    ATM.remove({ id: 'utilitarian:utility/green_dye' })
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
