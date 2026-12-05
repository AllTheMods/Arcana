/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
RecipeViewerEvents.removeEntries(`item`, ATM => {
    let removeByID = [
        `pamhc2foodextended:chocolatemilkitem`,
        `pamhc2foodextended:carrotjuiceitem`,
        `pamhc2foodextended:chickennoodlesoupitem`,
        `pamhc2foodextended:powdereddonutitem`
    ]
    removeByID.forEach(item => {
        ATM.remove(Ingredient.of(item))
    })
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
