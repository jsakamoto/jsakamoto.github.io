"use strict";
var Helper;
(function (Helper) {
    function scrollIntoView(element, alignToTop) {
        if (typeof (alignToTop) === 'undefined')
            alignToTop = true;
        element.scrollIntoView(alignToTop);
    }
    Helper.scrollIntoView = scrollIntoView;
    function getScreenMetrics() {
        const span = document.createElement('span');
        span.innerText = '_';
        span.style.position = 'fixed';
        span.style.visibility = 'hidden';
        document.body.appendChild(span);
        const charWidthPx = span.offsetWidth;
        span.remove();
        const screenWidthChar = Math.floor(document.body.clientWidth / charWidthPx);
        return { charWidthPx, screenWidthChar };
    }
    Helper.getScreenMetrics = getScreenMetrics;
    let timerId = null;
    window.addEventListener("mouseup", function (event) {
        if (timerId !== null)
            this.clearTimeout(timerId);
        timerId = this.setTimeout(() => { resetFocus(); }, 400);
    });
    function resetFocus() {
        const selection = window.getSelection();
        if (selection !== null && selection.type === 'Range')
            return;
        const commandLineInput = document.getElementById('command-line-input');
        if (commandLineInput !== null)
            commandLineInput.focus();
    }
    document.addEventListener('keydown', e => {
        if (e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'Tab' || (e.code === 'KeyL' && e.ctrlKey)) {
            if (e.srcElement.id === 'command-line-input') {
                e.preventDefault();
            }
        }
    });
})(Helper || (Helper = {}));
