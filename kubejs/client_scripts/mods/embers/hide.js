/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
RecipeViewerEvents.removeEntries(`item`, ATM => {
    let removeByID = [
        `embers:silver_sword`,
        `embers:silver_pickaxe`,
        `embers:silver_axe`,
        `embers:silver_shovel`,
        `embers:silver_hoe`
    ]
    removeByID.forEach(item => {
        ATM.remove(Ingredient.of(item))
    })
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
