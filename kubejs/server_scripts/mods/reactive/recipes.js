/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    ATM.custom({
        type: 'kubejs:shaped',
        pattern: ['v ', ' v'],
        key: { v: { item: 'reactive:flower_vine' } },
        result: { id: 'minecraft:purple_dye', count: 2 },
        'kubejs:mirror': false
    }).id('reactive:purple_from_flower_vine')

    ATM.custom({
        type: 'kubejs:shaped',
        pattern: [' v', 'v '],
        key: { v: { item: 'reactive:flower_vine' } },
        result: { id: 'minecraft:white_dye', count: 2 },
        'kubejs:mirror': false
    }).id('reactive:white_from_flower_vine')
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
