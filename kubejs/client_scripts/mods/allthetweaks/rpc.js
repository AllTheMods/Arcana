/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
let $ClientQuestFile = Java.loadClass("dev.ftb.mods.ftbquests.client.ClientQuestFile")
let $Minecraft = Java.loadClass("net.minecraft.client.Minecraft")
let $I18n = Java.loadClass("net.minecraft.client.resources.language.I18n")
let $ATTRpc = Java.loadClass("com.thevortex.allthetweaks.api.ATTRpc")
let $ObjectCompletedEvent = Java.loadClass("dev.ftb.mods.ftbquests.events.ObjectCompletedEvent")
let $EventResult = Java.loadClass("dev.architectury.event.EventResult")

let STAR_QUEST = "4E1957EEC79218DC"
let STAR_IMAGE =
    "https://raw.githubusercontent.com/AllTheMods/AllTheTweaks/1.21/src/main/resources/assets/allthetweaks/textures/item/atm_star.png"
let ARR_TAG = "arr"

let ticks = 0
let sinceRecount = 0
let recountQueued = false
let hadLevel = false

function dimensionName(level) {
    let id = String(level.dimension)
    let key = "dimension." + id.replace(":", ".")
    if ($I18n.exists(key)) return $I18n.get(key)

    return id
        .split(":")
        .pop()
        .split("_")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
}

function pushQuestProgress() {
    if (!$ClientQuestFile.exists()) return false

    let file = $ClientQuestFile.getInstance()
    let data = file.selfTeamData
    if (!data) return false

    let done = 0
    let total = 0
    let chapters = null
    let quests = null
    let quest = null
    let c = 0
    let q = 0

    try {
        chapters = file.getAllChapters()
        for (c = 0; c < chapters.size(); c++) {
            quests = chapters.get(c).getQuests()
            for (q = 0; q < quests.size(); q++) {
                quest = quests.get(q)
                if (quest.hasTag(ARR_TAG)) continue
                total++
                if (data.isCompleted(quest)) done++
            }
        }
    } catch (error) {
        return false
    }

    let starQuest = file.getQuest(file.getID(STAR_QUEST))
    $ATTRpc.setSmallImage(starQuest && data.isCompleted(starQuest) ? STAR_IMAGE : "")

    if (done > 0) {
        $ATTRpc.setState("Quests")
        $ATTRpc.setProgress(done, total)
    } else {
        $ATTRpc.clearState()
        $ATTRpc.clearProgress()
    }

    return true
}

$ObjectCompletedEvent.QUEST.register(() => {
    recountQueued = true
    return $EventResult.pass()
})

ClientEvents.tick(() => {
    let level = $Minecraft.getInstance().level

    if (level && !hadLevel) recountQueued = true
    hadLevel = !!level

    if (recountQueued && pushQuestProgress()) {
        recountQueued = false
        sinceRecount = 0
    }

    ticks++
    if (ticks < 40) return
    ticks = 0

    if (!level) {
        recountQueued = false
        return
    }

    $ATTRpc.setDetails("In " + dimensionName(level))

    sinceRecount++
    if (sinceRecount >= 15) {
        sinceRecount = 0
        pushQuestProgress()
    }
})

/*
*    This File has been authored by AllTheMods Staff, or a Community contributor for use in `All the Magic: Arcana` by ATMTeam.
*    As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
*/
