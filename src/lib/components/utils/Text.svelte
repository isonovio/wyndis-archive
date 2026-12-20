<script lang="ts">
    import { tokenizeText } from "$lib/types/text";

    interface Props { text: string }
    let { text }: Props = $props();
</script>

<div>
    {#each tokenizeText(text) as token}
        {#if token.isProper}
            <span class="proper">{token.text}</span>
        {:else}
            {token.text}
        {/if}
    {/each}
</div>

<style lang="postcss">
    @reference "$lib/styles/global.css";

    .proper {
        @apply font-sc;
    }
</style>
