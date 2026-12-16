import {appLesen} from '../bq/werkzeug/module.mjs'
import {gestaltungEinsetzen} from '../bq/werkzeug/gestaltung.mjs'
import {schriftenEinsetzen,schriftenLesen} from '../bq/werkzeug/schriften.mjs'
import fs from 'node:fs'
let raw=schriftenEinsetzen(gestaltungEinsetzen(appLesen('utf8')),schriftenLesen('bq')).toString()
const card=raw.slice(raw.indexOf('function glanceDay('),raw.indexOf('// The visit object is unique'))
if(!card.includes('function glanceHTML(')||card.length>45000) throw Error('Card extraction')
const probe=fs.readFileSync('nova/probe.js','utf8').replace('/*CARD*/',()=>card)
fs.writeFileSync('nova/probe.html',raw.replace('function glanceDay(',()=>probe+'\nfunction glanceDay('))
