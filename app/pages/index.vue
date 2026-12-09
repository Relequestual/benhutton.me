<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGithub, faLinkedin, faSpeakerDeck, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faCheckDouble, faCoffee } from '@fortawesome/free-solid-svg-icons'

const links = [
  { label: 'Twitter', href: 'https://twitter.com/relequestual', icon: faTwitter, tone: 'twitter' },
  { label: '{ JSON Schema }', href: 'https://json-schema.org' },
  { label: 'JSON Schema Dev', href: 'https://jsonschema.dev', icon: faCheckDouble, braces: true, tone: 'schema' },
  { label: 'Buy me a coffee', href: 'https://www.buymeacoffee.com/relequestual', icon: faCoffee, tone: 'coffee' },
  { label: 'GitHub', href: 'https://github.com/relequestual', icon: faGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/benhuttonuk/', icon: faLinkedin, tone: 'linkedin' },
  { label: 'Speaker Deck', href: 'https://speakerdeck.com/relequestual', icon: faSpeakerDeck, tone: 'speaker' },
  { label: 'Open Collective', href: 'https://opencollective.com/json-schema', tone: 'collective' },
]
</script>

<template>
  <main class="homepage">
    <img
      class="headshot"
      src="/images/headshot-150.webp"
      srcset="/images/headshot-150.webp 1x, /images/headshot-300.webp 2x"
      width="150"
      height="150"
      alt=""
    >
    <div class="card-position">
      <section class="card" aria-labelledby="page-title">
        <h1 id="page-title">Ben Hutton</h1>
        <nav class="profile-links" aria-label="Profile links">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            :class="['profile-link', link.tone && `profile-link--${link.tone}`]"
            target="_blank"
            rel="noopener"
          >
            <span v-if="link.braces" aria-hidden="true">{</span><FontAwesomeIcon
              v-if="link.icon"
              :icon="link.icon"
              aria-hidden="true"
            /><span v-if="link.braces" aria-hidden="true">}</span>
            {{ link.label }}
          </a>
        </nav>
        <p class="photo-credit">
          Photo by
          <a href="https://unsplash.com/@grakozy?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Greg Rakozy</a>
          on
          <a href="https://unsplash.com/collections/9415895/for-json-schema/717d1c58e33fd8f0119ed72f768a584a?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
        </p>
      </section>
    </div>
  </main>
</template>
