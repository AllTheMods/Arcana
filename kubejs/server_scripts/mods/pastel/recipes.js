/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    ATM.replaceOutput({ id: 'pastel:smelting/blackslag_ores/copper' }, 'minecraft:raw_copper', 'minecraft:copper_ingot')
    ATM.replaceOutput({ id: 'pastel:blasting/blackslag_ores/copper' }, 'minecraft:raw_copper', 'minecraft:copper_ingot')

    ATM.remove({ id: 'pastel:smelting/calcite_to_polished_calcite' })
    ATM.remove({ id: 'pastel:blasting/calcite_to_polished_calcite' })
    ATM.shaped('4x pastel:polished_calcite', ['SS', 'SS'], { S: 'minecraft:calcite' }).id('kubejs:pastel/polished_calcite')
    ATM.stonecutting('pastel:polished_calcite', 'minecraft:calcite').id('kubejs:pastel/polished_calcite_from_calcite_stonecutting')
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
