/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    ATM.custom({
        type: 'halcyon:mineral_purification',
        input: { tag: 'minecraft:logs_that_burn' },
        time: 300,
        result: { id: 'minecraft:charcoal' },
        nuggetResult: { id: 'utilitarian:tiny_charcoal', count: 2 }
    }).id('kubejs:halcyon/mineral_purification/charcoal')

    ATM.custom({
        type: 'halcyon:mineral_purification',
        input: { tag: 'c:ores/coal' },
        time: 300,
        result: { id: 'minecraft:coal' },
        nuggetResult: { id: 'utilitarian:tiny_coal', count: 2 }
    }).id('halcyon:mineral_purification/coal_ore')

    if (Platform.isLoaded('pastel')) {
        ATM.custom({
            type: 'halcyon:mineral_purification',
            input: { item: 'pastel:pure_coal' },
            time: 300,
            result: { id: 'minecraft:coal' },
            nuggetResult: { id: 'utilitarian:tiny_coal', count: 5 }
        }).id('halcyon:mod_integration/pastel/mineral_purification/pure_coal')
    }
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
