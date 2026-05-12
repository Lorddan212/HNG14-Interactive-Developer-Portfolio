<script lang="ts">
  import Hero from '$components/sections/Hero.svelte';
  import About from '$components/sections/About.svelte';
  import Projects from '$components/sections/Projects.svelte';
  import Skills from '$components/sections/Skills.svelte';
  import Timeline from '$components/sections/Timeline.svelte';
  import Contact from '$components/sections/Contact.svelte';
</script>

<svelte:head>
  <title>Daniel Odion Jegbefumhen | Frontend Web Developer</title>
  <meta
    name="description"
    content="Interactive SvelteKit portfolio for Daniel Odion Jegbefumhen, Frontend Web Developer offering responsive websites, UI implementation, technical support, and printing-service awareness."
  />
</svelte:head>

<Hero />
<About />
<Projects />
<Skills />
<Timeline />
<Contact />
