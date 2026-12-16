import {collection, deleteDoc, doc, onSnapshot, setDoc} from 'firebase/firestore'
import {useEffect, useState} from 'react'
import {db} from '../firebase'
import type {Boeking} from './types'

// Elke gebruiker heeft zijn eigen lijst: gebruikers/{uid}/boekingen/{id}
function boekingenVan(uid: string) {
  return collection(db, 'gebruikers', uid, 'boekingen')
}

export function nieuweId(uid: string): string {
  return doc(boekingenVan(uid)).id
}

type Status = {boekingen: Boeking[]; geladen: boolean; fout: unknown}

/** Houdt de boekingen live bij: een wijziging op het ene toestel verschijnt meteen op het andere. */
export function useBoekingen(uid: string): Status {
  const [status, setStatus] = useState<Status>({boekingen: [], geladen: false, fout: null})

  useEffect(
    () =>
      onSnapshot(
        boekingenVan(uid),
        snapshot => {
          const boekingen = snapshot.docs.map(d => ({...(d.data() as Omit<Boeking, 'id'>), id: d.id}))
          setStatus({boekingen, geladen: true, fout: null})
        },
        fout => setStatus(s => ({...s, geladen: true, fout})),
      ),
    [uid],
  )

  return status
}

export function bewaarBoeking(uid: string, boeking: Boeking) {
  const {id, ...gegevens} = boeking
  return setDoc(doc(boekingenVan(uid), id), gegevens)
}

export function verwijderBoeking(uid: string, id: string) {
  return deleteDoc(doc(boekingenVan(uid), id))
}
