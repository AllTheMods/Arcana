/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    ATM.forEachRecipe({ id: /^biblio(craft|biomes|woods):color\/[a-z_]+\/wood\/.+\/small_seat_back$/ }, recipe => {
        let key = JSON.parse(recipe.json).key
        key.R = { tag: 'c:rods/wooden' }
        recipe.set('key', key)
        recipe.set('pattern', ['W', 'S', 'R'])
    })
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
