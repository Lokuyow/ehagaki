type NotificationContent = typeof import('../components/NotificationDialogContent.svelte').default;
let loaded: NotificationContent | null = null;

export const importNotificationContent = async () => {
    const module = await import('../components/NotificationDialogContent.svelte');
    loaded = module.default;
    return module;
};
/** Lets a reopened dialog render its list together with its panel, without a skeleton first. */
export const getLoadedNotificationContent = () => loaded;
