import '../../app.css';
import '../../i18n';
import { mount } from 'svelte';
import ZapHarness from './ZapHarness.svelte';
mount(ZapHarness, { target: document.getElementById('app')! });
