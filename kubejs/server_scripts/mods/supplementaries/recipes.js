/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    ATM.remove({ id: 'supplementaries:stone_tile' })
    ATM.remove({ id: 'supplementaries:flint_block' })

    ATM.shaped('2x supplementaries:item_shelf', ['S S', '###'], {
        '#': '#minecraft:wooden_slabs',
        S: '#c:rods/wooden'
    }).id('supplementaries:item_shelf')

    ATM.shaped('supplementaries:flute', ['1  ', ' 1 ', '  1'], { '1': 'minecraft:bamboo' }).id('supplementaries:flute')
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
