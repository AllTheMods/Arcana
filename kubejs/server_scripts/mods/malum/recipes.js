/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    let runicBlocks = ['tainted_rock_bricks', 'small_tainted_rock_bricks', 'tainted_rock_tiles',
        'twisted_rock_bricks', 'small_twisted_rock_bricks', 'twisted_rock_tiles']
    runicBlocks.forEach(block => {
        ATM.replaceInput({ id: `malum:runic_${block}_wall` }, `malum:${block}`, `malum:runic_${block}`)
    })
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
