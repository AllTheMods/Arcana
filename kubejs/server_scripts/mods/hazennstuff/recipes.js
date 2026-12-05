/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    ATM.remove({ id: 'hazennstuff:crafting/materials/nether_star_fragment' })

    ATM.remove({ id: 'hazennstuff:crafting/runes/eldritch_rune' })
    ATM.shaped('hazennstuff:eldritch_rune', ['ROR', 'RRR', 'RRR'], {
        O: 'irons_spellbooks:blank_rune',
        R: '#irons_spellbooks:eldritch_focus'
    }).id('hazennstuff:crafting/runes/eldritch_rune')
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
