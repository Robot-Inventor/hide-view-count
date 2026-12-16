import { Timeline, type Tweet } from "twi-ext";

const onNewTweet = (tweet: Tweet): void => {
    const viewCount = tweet.element.querySelector<HTMLAnchorElement>("a[href$='analytics']");
    if (!viewCount) return;

    /*
     * Measures against incompatibility with "Minimal Theme for Twitter" or other extensions.
     * See [#7](https://github.com/Robot-Inventor/hide-view-count/issues/7)
     */
    viewCount.href = "";
    viewCount.style.display = "none";

    const { parentElement } = viewCount;
    if (!parentElement) return;

    const dot = parentElement.querySelector<HTMLElement>("[aria-hidden]");
    if (dot) {
        dot.style.display = "none";
    }
};

const timeline = new Timeline();
timeline.onNewTweet((tweet) => {
    onNewTweet(tweet);
});
