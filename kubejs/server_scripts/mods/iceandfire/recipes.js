/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    let armor = {
        helmet: ['###', '#X#'],
        chestplate: ['#X#', '###', '###'],
        leggings: ['###', '#X#', '# #'],
        boots: ['#X#', '# #']
    }
    Object.keys(armor).forEach(piece => {
        ATM.shaped(`iceandfire:armor_silver_metal_${piece}`, armor[piece], {
            '#': '#c:ingots/silver',
            X: '#c:gems/sapphire'
        }).id(`iceandfire:armor_silver_metal_${piece}`)
    })

    let tools = ['sword', 'pickaxe', 'axe', 'shovel', 'hoe']
    tools.forEach(tool => ATM.remove({ id: `iceandfire:silver_${tool}` }))

    ATM.replaceInput({ id: 'iceandfire:jar_empty' }, '#minecraft:planks',
        Ingredient.of('#minecraft:planks').except('forbidden_arcanus:edelwood_planks'))
    ATM.replaceInput({ id: 'iceandfire:wither_shard' }, '#c:bones/wither',
        Ingredient.of('#c:bones/wither').except('bhc:wither_bone'))
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
