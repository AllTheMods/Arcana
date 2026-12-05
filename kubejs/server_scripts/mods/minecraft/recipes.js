/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    ATM.replaceInput({ id: 'minecraft:bookshelf' }, '#minecraft:planks',
        Ingredient.of('#minecraft:planks').except('#allthemods:planks_with_bookshelf'))
    ATM.replaceInput({ id: 'minecraft:chest' }, '#minecraft:planks',
        Ingredient.of('#minecraft:planks').except('#allthemods:planks_with_chest'))
    ATM.replaceInput({ id: 'minecraft:charcoal' }, '#minecraft:logs_that_burn',
        Ingredient.of('#minecraft:logs_that_burn').except('#forcecraft:force_logs'))
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
