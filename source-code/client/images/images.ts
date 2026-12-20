

import arenaBehind from 'url:./fight-view/arena/fight-arena-behind.png'
import arenaInFront from 'url:./fight-view/arena/fight-arena-in-front.png'
import fightBanner from 'url:./fight-view/fight.png'

import loginBg from 'url:./login-bg.jpg'
import createButton from 'url:./pre-game/create-button.png'
import preGameBg from 'url:./pre-game/pre-game-bg.jpg'

import managerViewBg from 'url:./manager-view/bg.jpg'
import report from 'url:./manager-view/report.png'

import assault from 'url:./manager-view/abilities/assault-fighter.jpg'
import surveillance from 'url:./manager-view/abilities/do-surveillance.jpg'
import dope from 'url:./manager-view/abilities/dope-fighter.png'
import gatherEvidence from 'url:./manager-view/abilities/gather-evidence.png'
import guard from 'url:./manager-view/abilities/guard-fighter.jpg'
import murder from 'url:./manager-view/abilities/murder-fighter.jpg'
import contract from 'url:./manager-view/abilities/offer-contract.png'
import poison from 'url:./manager-view/abilities/poison-fighter.jpg'
import promote from 'url:./manager-view/abilities/promote-fighter.png'
import research from 'url:./manager-view/abilities/research-fighter.png'
import sellDrugs from 'url:./manager-view/abilities/sell-drugs.jpg'
import sueManager from 'url:./manager-view/abilities/sue-manager.jpg'
import train from 'url:./manager-view/abilities/train-fighter.png'


import defaultBlocking from 'url:./fight-view/fighter/default-skin/blocking.png'
import defaultDefending from 'url:./fight-view/fighter/default-skin/defending.png'
import defaultDodging from 'url:./fight-view/fighter/default-skin/dodging.png'
import defaultKicking from 'url:./fight-view/fighter/default-skin/kicking.png'
import defaultKnockedOut from 'url:./fight-view/fighter/default-skin/knocked-out.png'
import defaultPunching from 'url:./fight-view/fighter/default-skin/punching.png'
import defaultRecovering from 'url:./fight-view/fighter/default-skin/recovering.png'
import defaultTakingHit from 'url:./fight-view/fighter/default-skin/taking-hit.png'
import defaultVictory from 'url:./fight-view/fighter/default-skin/victory.png'
import defaultWalking from 'url:./fight-view/fighter/default-skin/walking.png'

import muscleBlocking from 'url:./fight-view/fighter/muscle-skin/blocking.png'
import muscleDefending from 'url:./fight-view/fighter/muscle-skin/defending.png'
import muscleDodging from 'url:./fight-view/fighter/muscle-skin/dodging.png'
import muscleIdle from 'url:./fight-view/fighter/muscle-skin/idle.png'
import muscleKicking from 'url:./fight-view/fighter/muscle-skin/kicking.png'
import muscleKnockedOut from 'url:./fight-view/fighter/muscle-skin/knocked-out.png'
import musclePunching from 'url:./fight-view/fighter/muscle-skin/punching.png'
import muscleRecovering from 'url:./fight-view/fighter/muscle-skin/recovering.png'
import muscleTakingHit from 'url:./fight-view/fighter/muscle-skin/taking-hit.png'
import muscleVictory from 'url:./fight-view/fighter/muscle-skin/victory.png'
import muscleWalking from 'url:./fight-view/fighter/muscle-skin/walking.png'

import fastBlocking from 'url:./fight-view/fighter/fast-skin/blocking.png'
import fastDefending from 'url:./fight-view/fighter/fast-skin/defending.png'
import fastDodging from 'url:./fight-view/fighter/fast-skin/dodging.png'
import fastIdle from 'url:./fight-view/fighter/fast-skin/idle.png'
import fastKicking from 'url:./fight-view/fighter/fast-skin/kicking.png'
import fastKnockedOut from 'url:./fight-view/fighter/fast-skin/knocked-out.png'
import fastPunching from 'url:./fight-view/fighter/fast-skin/punching.png'
import fastRecovering from 'url:./fight-view/fighter/fast-skin/recovering.png'
import fastTakingHit from 'url:./fight-view/fighter/fast-skin/taking-hit.png'
import fastVictory from 'url:./fight-view/fighter/fast-skin/victory.png'
import fastWalking from 'url:./fight-view/fighter/fast-skin/walking.png'
import FighterModelState from '../../types/fighter/fighter-model-states'


import { default as afterTraining, default as newsBg } from 'url:./pre-fight/after-training.png'
import assaulted from 'url:./pre-fight/assaulted.jpg'
import doped from 'url:./pre-fight/doped.jpg'
import drugOverdose from 'url:./pre-fight/drug-overdose.jpg'
import guarded from 'url:./pre-fight/guarded.png'
import hallucinate from 'url:./pre-fight/hallucinate.jpg'
import mainEventBg from 'url:./pre-fight/main-event-bg.jpg'
import mainEventNext from 'url:./pre-fight/main-event-small.jpg'
import murdered from 'url:./pre-fight/murder-news.jpg'
import preFightNewsBg from 'url:./pre-fight/pre-fight-news-bg.jpg'
import sick from 'url:./pre-fight/sick.png'



export type FighterImageObj = {
  modelState: FighterModelState,
  image: any
}

export const defaultFighterImages: FighterImageObj[] = [
  { modelState: 'Blocking', image: defaultBlocking },
  { modelState: 'Defending', image: defaultDefending },
  { modelState: 'Dodging', image: defaultDodging },
  { modelState: 'Kicking', image: defaultKicking },
  { modelState: 'Knocked Out', image: defaultKnockedOut },
  { modelState: 'Punching', image: defaultPunching },
  { modelState: 'Recovering', image: defaultRecovering },
  { modelState: 'Victory', image: defaultVictory },
  { modelState: 'Walking', image: defaultWalking },
  { modelState: 'Idle', image: defaultWalking },
  { modelState: 'Taking Hit', image: defaultTakingHit }
]

export const muscleFighterImages: FighterImageObj[] = [
  { modelState: 'Blocking', image: muscleBlocking },
  { modelState: 'Defending', image: muscleDefending },
  { modelState: 'Dodging', image: muscleDodging },
  { modelState: 'Kicking', image: muscleKicking },
  { modelState: 'Knocked Out', image: muscleKnockedOut },
  { modelState: 'Punching', image: musclePunching },
  { modelState: 'Recovering', image: muscleRecovering },
  { modelState: 'Victory', image: muscleVictory },
  { modelState: 'Walking', image: muscleWalking },
  { modelState: 'Idle', image: muscleIdle },
  { modelState: 'Taking Hit', image: muscleTakingHit }
]

export const fastFighterImages: FighterImageObj[] = [
  { modelState: 'Blocking', image: fastBlocking },
  { modelState: 'Defending', image: fastDefending },
  { modelState: 'Dodging', image: fastDodging },
  { modelState: 'Kicking', image: fastKicking },
  { modelState: 'Knocked Out', image: fastKnockedOut },
  { modelState: 'Punching', image: fastPunching },
  { modelState: 'Recovering', image: fastRecovering },
  { modelState: 'Victory', image: fastVictory },
  { modelState: 'Walking', image: fastWalking },
  { modelState: 'Idle', image: fastIdle },
  { modelState: 'Taking Hit', image: fastTakingHit }
]


export const fightUiImages = [
  ...defaultFighterImages.map(imageObj => imageObj.image),
  ...fastFighterImages.map(imageObj => imageObj.image),
  ...muscleFighterImages.map(imageObj => imageObj.image),
  fightBanner,
  arenaBehind,
  arenaInFront
]

export const images = {
  ...fightUiImages,
  loginBg,
  preGameBg,
  createButton,
  managerViewBg,
  report,
  assault,
  surveillance,
  dope,
  gatherEvidence,
  guard,
  murder,
  contract,
  poison,
  promote,
  research,
  sellDrugs,
  sueManager,
  train,

  newsBg,
  mainEventBg,
  preFightNewsBg,
  afterTraining,
  mainEventNext,
  assaulted,
  doped,
  drugOverdose,
  guarded,
  murdered,
  sick,
  hallucinate
}