
/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
ServerEvents.recipes(ATM => {
    ATM.remove({ id: 'sauce:grand_experience_gem' });
    ATM.remove({ id: 'sauce:supreme_experience_gem' });

    $ArsNouveau$EnchantingApparatus(
        ATM,
        'allthemodium:unobtainium_allthemodium_alloy_ingot',
        [
            'primalmagick:hallowsteel_ingot',
            'ars_nouveau:air_essence',
            '#c:ingots/allthemodium',
            'ars_nouveau:earth_essence',
            'allthemodium:piglich_heart',
            'ars_nouveau:fire_essence',
            '#c:ingots/unobtainium',
            'ars_nouveau:water_essence'
        ],
        'ars_nouveau:source_gem',
        false,
        35000,
        'unobtainium_allthemodium_alloy_ingot'
    );
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
