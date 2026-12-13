<script setup lang="ts">
// The Bilanz box of a plant cell: a switch "light on / off" shows which of the two processes run (Fotosynthese,
// Zellatmung) and which arrows are active. A process that rests is marked by a dashed frame and the word "ruht", not by
// colour alone. Under it, one sentence says what goes in and out of the cell as a whole. The names come as props. Its
// logic is in BilanzKasten.ts. It is a display with a switch, not an exercise.
import { computed, ref, useId } from "vue";
import {
  FOTOSYNTHESE,
  gasaustausch,
  laeuft as prozessLaeuft,
  ZELLATMUNG,
  type Prozess,
  type Stoff,
} from "./BilanzKasten.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** The title above the box. */
  titel: string;
  /** The label of the switch group. */
  schalterLabel: string;
  /** The label "light on". */
  lichtAn: string;
  /** The label "light off". */
  lichtAus: string;
  /** The names of the two processes: Fotosynthese and Zellatmung. */
  fotosynthese: string;
  zellatmung: string;
  /** The names of the substances. */
  licht: string;
  wasser: string;
  co2: string;
  zucker: string;
  o2: string;
  energie: string;
  /** The words for the directions, with the arrow already in front, for example "→ hinein". */
  hinein: string;
  heraus: string;
  /** The words for a running and a resting process. */
  laeuft: string;
  ruht: string;
  /** The sentence for the whole cell in the light. */
  summeHell: string;
  /** The sentence for the whole cell in the dark. */
  summeDunkel: string;
}>();

const hell = ref(true);
const id = useId();
const namen = computed<Record<Stoff, string>>(() => ({
  licht: props.licht,
  wasser: props.wasser,
  co2: props.co2,
  zucker: props.zucker,
  o2: props.o2,
  energie: props.energie,
}));
const boxen = computed(() =>
  (["fotosynthese", "zellatmung"] as Prozess[]).map((p) => ({
    id: p,
    name: p === "fotosynthese" ? props.fotosynthese : props.zellatmung,
    zeilen: p === "fotosynthese" ? FOTOSYNTHESE : ZELLATMUNG,
    aktiv: prozessLaeuft(p, hell.value),
  })),
);
const summe = computed(() => (gasaustausch(hell.value).o2 === "heraus" ? props.summeHell : props.summeDunkel));
</script>

<template>
  <section class="bilanz" :aria-labelledby="`${id}-titel`">
    <p :id="`${id}-titel`" class="bilanz-titel">{{ titel }}</p>
    <fieldset class="bilanz-schalter">
      <legend>{{ schalterLabel }}</legend>
      <label class="bilanz-option">
        <input type="radio" :name="`${id}-licht`" :checked="hell" @change="hell = true" />
        <span>{{ lichtAn }}</span>
      </label>
      <label class="bilanz-option">
        <input type="radio" :name="`${id}-licht`" :checked="!hell" @change="hell = false" />
        <span>{{ lichtAus }}</span>
      </label>
    </fieldset>
    <div class="bilanz-boxen">
      <div v-for="b in boxen" :key="b.id" class="bilanz-box" :class="b.aktiv ? 'bilanz-aktiv' : 'bilanz-ruht'">
        <p class="bilanz-name">
          {{ b.name }}: <strong>{{ b.aktiv ? laeuft : ruht }}</strong>
        </p>
        <ul class="bilanz-liste">
          <li v-for="z in b.zeilen" :key="z.stoff + z.richtung">
            <span class="bilanz-richtung">{{ z.richtung === "hinein" ? hinein : heraus }}</span>
            {{ namen[z.stoff] }}
          </li>
        </ul>
      </div>
    </div>
    <p class="bilanz-summe" aria-live="polite">{{ summe }}</p>
  </section>
</template>

<style scoped>
.bilanz {
  margin: 1rem 0;
  max-width: 34rem;
}
.bilanz-titel {
  font-weight: 600;
  margin: 0 0 0.5rem;
}
.bilanz-schalter {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  margin: 0 0 0.75rem;
  padding: 0.5rem 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
}
.bilanz-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}
.bilanz-boxen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.bilanz-box {
  flex: 1 1 14rem;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  border: 3px solid var(--page-accent);
  background: var(--page-surface);
}
.bilanz-ruht {
  border-style: dashed;
  border-color: var(--page-border);
  color: var(--page-muted);
}
.bilanz-name {
  margin: 0 0 0.25rem;
}
.bilanz-liste {
  margin: 0;
  padding-left: 1.1rem;
}
.bilanz-richtung {
  font-weight: 600;
  margin-right: 0.25rem;
}
.bilanz-summe {
  margin: 0.75rem 0 0;
  font-weight: 600;
}
</style>
