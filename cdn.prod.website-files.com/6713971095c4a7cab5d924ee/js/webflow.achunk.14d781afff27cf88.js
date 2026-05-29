(self.webpackChunk = self.webpackChunk || []).push([
    ["345"], {
        57470: function() {
            Webflow.require("ix2").init({
                events: {
                    e: {
                        id: "e",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLLING_IN_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                            config: {
                                actionListId: "a",
                                affectedElements: {},
                                duration: 0
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|9e4a9ff2-bb3b-a532-bdc2-5502c6bc087f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|9e4a9ff2-bb3b-a532-bdc2-5502c6bc087f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: [{
                            continuousParameterGroupId: "a-p",
                            smoothing: 82,
                            startsEntering: !1,
                            addStartOffset: !0,
                            addOffsetValue: 2,
                            startsExiting: !1,
                            addEndOffset: !1,
                            endOffsetValue: 50
                        }],
                        createdOn: 0x192b01ed131
                    },
                    "e-2": {
                        id: "e-2",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-40"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192bac246ea
                    },
                    "e-3": {
                        id: "e-3",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-2"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192bac246ea
                    },
                    "e-4": {
                        id: "e-4",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-4",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-5"
                            }
                        },
                        mediaQueries: ["small", "tiny"],
                        target: {
                            id: "88adbff4-480a-5116-aa4e-698e2d6f7a53",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "88adbff4-480a-5116-aa4e-698e2d6f7a53",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c0178e4f
                    },
                    "e-5": {
                        id: "e-5",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-5",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-41"
                            }
                        },
                        mediaQueries: ["small", "tiny"],
                        target: {
                            id: "88adbff4-480a-5116-aa4e-698e2d6f7a53",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "88adbff4-480a-5116-aa4e-698e2d6f7a53",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c0178e4f
                    },
                    "e-6": {
                        id: "e-6",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "TAB_ACTIVE",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-6",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-7"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            selector: ".standard-tab",
                            originalId: "66d8453448cd16dd6d55e214|8989cbbb-e7f1-215a-dd38-f9329dba4ec8",
                            appliesTo: "CLASS"
                        },
                        targets: [{
                            selector: ".standard-tab",
                            originalId: "66d8453448cd16dd6d55e214|8989cbbb-e7f1-215a-dd38-f9329dba4ec8",
                            appliesTo: "CLASS"
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x17065a4ebbc
                    },
                    "e-7": {
                        id: "e-7",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "TAB_INACTIVE",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-7",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-6"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            selector: ".standard-tab",
                            originalId: "66d8453448cd16dd6d55e214|8989cbbb-e7f1-215a-dd38-f9329dba4ec8",
                            appliesTo: "CLASS"
                        },
                        targets: [{
                            selector: ".standard-tab",
                            originalId: "66d8453448cd16dd6d55e214|8989cbbb-e7f1-215a-dd38-f9329dba4ec8",
                            appliesTo: "CLASS"
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x17065a4ebbd
                    },
                    "e-10": {
                        id: "e-10",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-9",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-11"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|9e4a9ff2-bb3b-a532-bdc2-5502c6bc087f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|9e4a9ff2-bb3b-a532-bdc2-5502c6bc087f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4b48baa
                    },
                    "e-11": {
                        id: "e-11",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_OUT_OF_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-10"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|9e4a9ff2-bb3b-a532-bdc2-5502c6bc087f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|9e4a9ff2-bb3b-a532-bdc2-5502c6bc087f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4b48bab
                    },
                    "e-12": {
                        id: "e-12",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-13"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "671aacdfbf7afe7ab46bc70a",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671aacdfbf7afe7ab46bc70a",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4b5e171
                    },
                    "e-13": {
                        id: "e-13",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-12"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "671aacdfbf7afe7ab46bc70a",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671aacdfbf7afe7ab46bc70a",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4b5e171
                    },
                    "e-14": {
                        id: "e-14",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-9",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-15"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "671aacdfbf7afe7ab46bc70a|0185004d-55cc-c312-b62b-3a0f63634063",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671aacdfbf7afe7ab46bc70a|0185004d-55cc-c312-b62b-3a0f63634063",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4b66de9
                    },
                    "e-15": {
                        id: "e-15",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_OUT_OF_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-14"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "671aacdfbf7afe7ab46bc70a|0185004d-55cc-c312-b62b-3a0f63634063",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671aacdfbf7afe7ab46bc70a|0185004d-55cc-c312-b62b-3a0f63634063",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4b66dea
                    },
                    "e-16": {
                        id: "e-16",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-9",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-17"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "ba614d1a-6499-4c2c-764e-b376071a577a",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "ba614d1a-6499-4c2c-764e-b376071a577a",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 25,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4b70994
                    },
                    "e-17": {
                        id: "e-17",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_OUT_OF_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-16"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "ba614d1a-6499-4c2c-764e-b376071a577a",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "ba614d1a-6499-4c2c-764e-b376071a577a",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 25,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4b70994
                    },
                    "e-18": {
                        id: "e-18",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-19"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "671a9bfb28eac24fb0a10b06",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671a9bfb28eac24fb0a10b06",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4e95e6d
                    },
                    "e-19": {
                        id: "e-19",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-18"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "671a9bfb28eac24fb0a10b06",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671a9bfb28eac24fb0a10b06",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192c4e95e6d
                    },
                    "e-20": {
                        id: "e-20",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-21"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "67192b6ffbf9ee72cf1dbf32",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "67192b6ffbf9ee72cf1dbf32",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192ca46ee85
                    },
                    "e-21": {
                        id: "e-21",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-20"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "67192b6ffbf9ee72cf1dbf32",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "67192b6ffbf9ee72cf1dbf32",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192ca46ee85
                    },
                    "e-22": {
                        id: "e-22",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-23"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "67192b6ffbf9ee72cf1dbf32|afedfe31-667c-c7b3-0247-375a5e7af9ae",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "67192b6ffbf9ee72cf1dbf32|afedfe31-667c-c7b3-0247-375a5e7af9ae",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192ca4b0dc8
                    },
                    "e-25": {
                        id: "e-25",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLLING_IN_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                            config: {
                                actionListId: "a-10",
                                affectedElements: {},
                                duration: 0
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "67192b6ffbf9ee72cf1dbf32|cafe7420-bb79-1c7e-c1a0-8b5be32c0a9b",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "67192b6ffbf9ee72cf1dbf32|cafe7420-bb79-1c7e-c1a0-8b5be32c0a9b",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: [{
                            continuousParameterGroupId: "a-10-p",
                            smoothing: 78,
                            startsEntering: !1,
                            addStartOffset: !1,
                            addOffsetValue: 50,
                            startsExiting: !1,
                            addEndOffset: !1,
                            endOffsetValue: 50
                        }],
                        createdOn: 0x192ca648c12
                    },
                    "e-26": {
                        id: "e-26",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-11",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-27"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "67192b6ffbf9ee72cf1dbf32|ddab0ff8-12df-a161-3538-2d6f1915d603",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "67192b6ffbf9ee72cf1dbf32|ddab0ff8-12df-a161-3538-2d6f1915d603",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192cab76a20
                    },
                    "e-27": {
                        id: "e-27",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-12",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-26"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "67192b6ffbf9ee72cf1dbf32|ddab0ff8-12df-a161-3538-2d6f1915d603",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "67192b6ffbf9ee72cf1dbf32|ddab0ff8-12df-a161-3538-2d6f1915d603",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192cab76a21
                    },
                    "e-28": {
                        id: "e-28",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLLING_IN_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                            config: {
                                actionListId: "a-13",
                                affectedElements: {},
                                duration: 0
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "76e069ff-c8ca-48d5-a2f0-8df7e62ea156",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "76e069ff-c8ca-48d5-a2f0-8df7e62ea156",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: [{
                            continuousParameterGroupId: "a-13-p",
                            smoothing: 82,
                            startsEntering: !1,
                            addStartOffset: !1,
                            addOffsetValue: 50,
                            startsExiting: !1,
                            addEndOffset: !1,
                            endOffsetValue: 50
                        }],
                        createdOn: 0x192d0ebcc3a
                    },
                    "e-29": {
                        id: "e-29",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLLING_IN_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                            config: {
                                actionListId: "a-13",
                                affectedElements: {},
                                duration: 0
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|b307c7b7-3fe5-c6a6-daad-d75e5a7cf2ac",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|b307c7b7-3fe5-c6a6-daad-d75e5a7cf2ac",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: [{
                            continuousParameterGroupId: "a-13-p",
                            smoothing: 82,
                            startsEntering: !1,
                            addStartOffset: !1,
                            addOffsetValue: 50,
                            startsExiting: !1,
                            addEndOffset: !1,
                            endOffsetValue: 50
                        }],
                        createdOn: 0x192d0ed096a
                    },
                    "e-30": {
                        id: "e-30",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-31"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "671bca3037849691a0b01331|df1fe020-082e-8fe5-57c5-ecca63e695bc",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671bca3037849691a0b01331|df1fe020-082e-8fe5-57c5-ecca63e695bc",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192d3f79cb5
                    },
                    "e-32": {
                        id: "e-32",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-22",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-33"
                            }
                        },
                        mediaQueries: ["medium", "small", "tiny"],
                        target: {
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192d3fd0bfb
                    },
                    "e-33": {
                        id: "e-33",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-23",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-32"
                            }
                        },
                        mediaQueries: ["medium", "small", "tiny"],
                        target: {
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192d3fd0bfb
                    },
                    "e-34": {
                        id: "e-34",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-35"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "672789af876a9124f949da31|12f816ea-c328-d44a-2cf5-9cecf82e7c75",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672789af876a9124f949da31|12f816ea-c328-d44a-2cf5-9cecf82e7c75",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f29e7bf3
                    },
                    "e-36": {
                        id: "e-36",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-37"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "67279978e1ad2fc63b382a99|12f816ea-c328-d44a-2cf5-9cecf82e7c75",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "67279978e1ad2fc63b382a99|12f816ea-c328-d44a-2cf5-9cecf82e7c75",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f2ad362b
                    },
                    "e-38": {
                        id: "e-38",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-39"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "672789af876a9124f949da31",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672789af876a9124f949da31",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f2b60762
                    },
                    "e-39": {
                        id: "e-39",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-38"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "672789af876a9124f949da31",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672789af876a9124f949da31",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f2b60762
                    },
                    "e-40": {
                        id: "e-40",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-16",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-41"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            selector: ".fs-consent_prefs_checkbox",
                            originalId: "604754d4dda4d04793554a12|a33fc45e-0d3f-689d-9c21-1e7d11312e2e",
                            appliesTo: "CLASS"
                        },
                        targets: [{
                            selector: ".fs-consent_prefs_checkbox",
                            originalId: "604754d4dda4d04793554a12|a33fc45e-0d3f-689d-9c21-1e7d11312e2e",
                            appliesTo: "CLASS"
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x17819f56bba
                    },
                    "e-41": {
                        id: "e-41",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-17",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-40"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            selector: ".fs-consent_prefs_checkbox",
                            originalId: "604754d4dda4d04793554a12|a33fc45e-0d3f-689d-9c21-1e7d11312e2e",
                            appliesTo: "CLASS"
                        },
                        targets: [{
                            selector: ".fs-consent_prefs_checkbox",
                            originalId: "604754d4dda4d04793554a12|a33fc45e-0d3f-689d-9c21-1e7d11312e2e",
                            appliesTo: "CLASS"
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x17819f56bbb
                    },
                    "e-42": {
                        id: "e-42",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-43"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "6727ae653ca09a961429ee5b|da308960-3e71-c92c-3406-d95431cc1a18",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6727ae653ca09a961429ee5b|da308960-3e71-c92c-3406-d95431cc1a18",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f31f837f
                    },
                    "e-44": {
                        id: "e-44",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-45"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "6727ae653ca09a961429ee5b",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6727ae653ca09a961429ee5b",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f33b14e7
                    },
                    "e-45": {
                        id: "e-45",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-44"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "6727ae653ca09a961429ee5b",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6727ae653ca09a961429ee5b",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f33b14e8
                    },
                    "e-46": {
                        id: "e-46",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-47"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "6727bf9c2617adea8ff62ca1|12f816ea-c328-d44a-2cf5-9cecf82e7c75",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6727bf9c2617adea8ff62ca1|12f816ea-c328-d44a-2cf5-9cecf82e7c75",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f3423323
                    },
                    "e-48": {
                        id: "e-48",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-49"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "6727bf9c2617adea8ff62ca1",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6727bf9c2617adea8ff62ca1",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f3423323
                    },
                    "e-49": {
                        id: "e-49",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-48"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "6727bf9c2617adea8ff62ca1",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6727bf9c2617adea8ff62ca1",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192f3423323
                    },
                    "e-51": {
                        id: "e-51",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-18",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-58"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "671bca3037849691a0b01331|cbc523f3-66d9-fdd5-4346-462c526e6f5c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671bca3037849691a0b01331|cbc523f3-66d9-fdd5-4346-462c526e6f5c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x191bd675154
                    },
                    "e-58": {
                        id: "e-58",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-19",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-51"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "671bca3037849691a0b01331|cbc523f3-66d9-fdd5-4346-462c526e6f5c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671bca3037849691a0b01331|cbc523f3-66d9-fdd5-4346-462c526e6f5c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x191bd675154
                    },
                    "e-65": {
                        id: "e-65",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-18",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-68"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "671bca3037849691a0b01331|cbc523f3-66d9-fdd5-4346-462c526e6f5b",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671bca3037849691a0b01331|cbc523f3-66d9-fdd5-4346-462c526e6f5b",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x191bd675154
                    },
                    "e-68": {
                        id: "e-68",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-19",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-65"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "671bca3037849691a0b01331|cbc523f3-66d9-fdd5-4346-462c526e6f5b",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671bca3037849691a0b01331|cbc523f3-66d9-fdd5-4346-462c526e6f5b",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x191bd675154
                    },
                    "e-69": {
                        id: "e-69",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-70"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "671bca3037849691a0b01331",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671bca3037849691a0b01331",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192fd841bae
                    },
                    "e-70": {
                        id: "e-70",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-69"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "671bca3037849691a0b01331",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "671bca3037849691a0b01331",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192fd841baf
                    },
                    "e-71": {
                        id: "e-71",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-72"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "672a740a15534170b3af08ff|3623d1cc-7c57-228b-a756-2ef011369e1c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672a740a15534170b3af08ff|3623d1cc-7c57-228b-a756-2ef011369e1c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192fdf0d9ec
                    },
                    "e-73": {
                        id: "e-73",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-74"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "672a740a15534170b3af08ff",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672a740a15534170b3af08ff",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192fdf12cfd
                    },
                    "e-74": {
                        id: "e-74",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-73"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "672a740a15534170b3af08ff",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672a740a15534170b3af08ff",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192fdf12d1f
                    },
                    "e-75": {
                        id: "e-75",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-76"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "672a749f814f40f53c4dc4be",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672a749f814f40f53c4dc4be",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192fdf180cc
                    },
                    "e-76": {
                        id: "e-76",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-75"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "672a749f814f40f53c4dc4be",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672a749f814f40f53c4dc4be",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192fdf180cc
                    },
                    "e-77": {
                        id: "e-77",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-78"
                            }
                        },
                        mediaQueries: ["main", "medium", "small"],
                        target: {
                            id: "672a749f814f40f53c4dc4be|3623d1cc-7c57-228b-a756-2ef011369e1c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "672a749f814f40f53c4dc4be|3623d1cc-7c57-228b-a756-2ef011369e1c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x192fdf1aacc
                    },
                    "e-81": {
                        id: "e-81",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_UP",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-2",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-82"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "6764072e7bb693df70be1c34",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6764072e7bb693df70be1c34",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x193def47e3e
                    },
                    "e-82": {
                        id: "e-82",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "PAGE_SCROLL_DOWN",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-3",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-81"
                            }
                        },
                        mediaQueries: ["main", "medium"],
                        target: {
                            id: "6764072e7bb693df70be1c34",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6764072e7bb693df70be1c34",
                            appliesTo: "PAGE",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x193def47e3f
                    },
                    "e-83": {
                        id: "e-83",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLLING_IN_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                            config: {
                                actionListId: "a-10",
                                affectedElements: {},
                                duration: 0
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6764072e7bb693df70be1c34|6d783518-3d6d-ee07-7aa4-5e3ffd269b4c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6764072e7bb693df70be1c34|6d783518-3d6d-ee07-7aa4-5e3ffd269b4c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: [{
                            continuousParameterGroupId: "a-10-p",
                            smoothing: 88,
                            startsEntering: !1,
                            addStartOffset: !1,
                            addOffsetValue: 50,
                            startsExiting: !1,
                            addEndOffset: !1,
                            endOffsetValue: 50
                        }],
                        createdOn: 0x193defa2a80
                    },
                    "e-84": {
                        id: "e-84",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLLING_IN_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                            config: {
                                actionListId: "a-10",
                                affectedElements: {},
                                duration: 0
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6764072e7bb693df70be1c34|99ac15ef-6f9f-72fa-cdbd-b56ddd57b8be",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6764072e7bb693df70be1c34|99ac15ef-6f9f-72fa-cdbd-b56ddd57b8be",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: [{
                            continuousParameterGroupId: "a-10-p",
                            smoothing: 88,
                            startsEntering: !1,
                            addStartOffset: !1,
                            addOffsetValue: 50,
                            startsExiting: !1,
                            addEndOffset: !1,
                            endOffsetValue: 50
                        }],
                        createdOn: 0x193defa6ece
                    },
                    "e-85": {
                        id: "e-85",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-20",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-86"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            selector: ".accordion-item",
                            originalId: "674e68231ca3b15ecc481d38|beba2ec1-e188-ffc8-6ad1-93b50ad404a2",
                            appliesTo: "CLASS"
                        },
                        targets: [{
                            selector: ".accordion-item",
                            originalId: "674e68231ca3b15ecc481d38|beba2ec1-e188-ffc8-6ad1-93b50ad404a2",
                            appliesTo: "CLASS"
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x18077d8ba26
                    },
                    "e-86": {
                        id: "e-86",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-21",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-85"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            selector: ".accordion-item",
                            originalId: "674e68231ca3b15ecc481d38|beba2ec1-e188-ffc8-6ad1-93b50ad404a2",
                            appliesTo: "CLASS"
                        },
                        targets: [{
                            selector: ".accordion-item",
                            originalId: "674e68231ca3b15ecc481d38|beba2ec1-e188-ffc8-6ad1-93b50ad404a2",
                            appliesTo: "CLASS"
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x18077d8ba2c
                    },
                    "e-87": {
                        id: "e-87",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLLING_IN_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                            config: {
                                actionListId: "a-13",
                                affectedElements: {},
                                duration: 0
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6764072e7bb693df70be1c34|ab2ef2b3-6ec0-da36-eeba-8ffc8cf5bfcb",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6764072e7bb693df70be1c34|ab2ef2b3-6ec0-da36-eeba-8ffc8cf5bfcb",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: [{
                            continuousParameterGroupId: "a-13-p",
                            smoothing: 88,
                            startsEntering: !1,
                            addStartOffset: !1,
                            addOffsetValue: 50,
                            startsExiting: !1,
                            addEndOffset: !1,
                            endOffsetValue: 50
                        }],
                        createdOn: 0x193e316786d
                    },
                    "e-88": {
                        id: "e-88",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_INTO_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-9",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-89"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "6764072e7bb693df70be1c34|6d783518-3d6d-ee07-7aa4-5e3ffd269b4c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6764072e7bb693df70be1c34|6d783518-3d6d-ee07-7aa4-5e3ffd269b4c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1942d4814a8
                    },
                    "e-89": {
                        id: "e-89",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "SCROLL_OUT_OF_VIEW",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-8",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-88"
                            }
                        },
                        mediaQueries: ["main", "medium", "small", "tiny"],
                        target: {
                            id: "6764072e7bb693df70be1c34|6d783518-3d6d-ee07-7aa4-5e3ffd269b4c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6764072e7bb693df70be1c34|6d783518-3d6d-ee07-7aa4-5e3ffd269b4c",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: 0,
                            scrollOffsetUnit: "%",
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1942d4814a9
                    },
                    "e-90": {
                        id: "e-90",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-14",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-91"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x19859af5ee8
                    },
                    "e-91": {
                        id: "e-91",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-15",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-90"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x19859af5ee9
                    },
                    "e-92": {
                        id: "e-92",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-24",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-93"
                            }
                        },
                        mediaQueries: ["small"],
                        target: {
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x19863ffa020
                    },
                    "e-93": {
                        id: "e-93",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-25",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-92"
                            }
                        },
                        mediaQueries: ["small"],
                        target: {
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x19863ffa020
                    },
                    "e-94": {
                        id: "e-94",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-26",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-95"
                            }
                        },
                        mediaQueries: ["tiny"],
                        target: {
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x19864031efd
                    },
                    "e-95": {
                        id: "e-95",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_SECOND_CLICK",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-27",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-94"
                            }
                        },
                        mediaQueries: ["tiny"],
                        target: {
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x19864031efd
                    },
                    "e-96": {
                        id: "e-96",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-97"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|23c7c01e-17d5-6156-83b7-5cc54fd24aae",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|23c7c01e-17d5-6156-83b7-5cc54fd24aae",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e955a5d
                    },
                    "e-97": {
                        id: "e-97",
                        name: "",
                        animationType: "custom",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-96"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|23c7c01e-17d5-6156-83b7-5cc54fd24aae",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|23c7c01e-17d5-6156-83b7-5cc54fd24aae",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e955a5e
                    },
                    "e-98": {
                        id: "e-98",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-99"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|c50cdc1d-cfbd-3f0d-7331-64f88bcb5e25",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|c50cdc1d-cfbd-3f0d-7331-64f88bcb5e25",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9bca10
                    },
                    "e-99": {
                        id: "e-99",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-98"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|c50cdc1d-cfbd-3f0d-7331-64f88bcb5e25",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|c50cdc1d-cfbd-3f0d-7331-64f88bcb5e25",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9bca10
                    },
                    "e-100": {
                        id: "e-100",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-101"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|4aeea4ea-559c-0252-a3f0-db50eca6a971",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|4aeea4ea-559c-0252-a3f0-db50eca6a971",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c0ccb
                    },
                    "e-101": {
                        id: "e-101",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-100"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|4aeea4ea-559c-0252-a3f0-db50eca6a971",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|4aeea4ea-559c-0252-a3f0-db50eca6a971",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c0ccb
                    },
                    "e-102": {
                        id: "e-102",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-103"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|f8943370-8053-ffa6-15e6-9aef0a2a64c6",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|f8943370-8053-ffa6-15e6-9aef0a2a64c6",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c1000
                    },
                    "e-103": {
                        id: "e-103",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-102"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|f8943370-8053-ffa6-15e6-9aef0a2a64c6",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|f8943370-8053-ffa6-15e6-9aef0a2a64c6",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c1000
                    },
                    "e-104": {
                        id: "e-104",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-105"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|afe15c27-c7ff-999f-5fc2-c711452adb13",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|afe15c27-c7ff-999f-5fc2-c711452adb13",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c1259
                    },
                    "e-105": {
                        id: "e-105",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-104"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|afe15c27-c7ff-999f-5fc2-c711452adb13",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|afe15c27-c7ff-999f-5fc2-c711452adb13",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c1259
                    },
                    "e-106": {
                        id: "e-106",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-107"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|c9a28c12-d71b-68b7-4af6-539e9d1df54f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|c9a28c12-d71b-68b7-4af6-539e9d1df54f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c14a7
                    },
                    "e-107": {
                        id: "e-107",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-106"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|c9a28c12-d71b-68b7-4af6-539e9d1df54f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|c9a28c12-d71b-68b7-4af6-539e9d1df54f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c14a7
                    },
                    "e-108": {
                        id: "e-108",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-109"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|885f38e3-6d52-e0f1-70e4-23394a70a2fe",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|885f38e3-6d52-e0f1-70e4-23394a70a2fe",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c1942
                    },
                    "e-109": {
                        id: "e-109",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-108"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|885f38e3-6d52-e0f1-70e4-23394a70a2fe",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|885f38e3-6d52-e0f1-70e4-23394a70a2fe",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c1942
                    },
                    "e-110": {
                        id: "e-110",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-111"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|5e62dc9c-4224-3db3-6047-0c38429eef4f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|5e62dc9c-4224-3db3-6047-0c38429eef4f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c1d07
                    },
                    "e-111": {
                        id: "e-111",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-110"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|5e62dc9c-4224-3db3-6047-0c38429eef4f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|5e62dc9c-4224-3db3-6047-0c38429eef4f",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c1d07
                    },
                    "e-112": {
                        id: "e-112",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-113"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|49493def-99a9-08f8-afc2-571699f3bd45",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|49493def-99a9-08f8-afc2-571699f3bd45",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c2046
                    },
                    "e-113": {
                        id: "e-113",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-112"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|49493def-99a9-08f8-afc2-571699f3bd45",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|49493def-99a9-08f8-afc2-571699f3bd45",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c2046
                    },
                    "e-114": {
                        id: "e-114",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-115"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|517eca70-8997-cf39-b099-e9fe60513b8d",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|517eca70-8997-cf39-b099-e9fe60513b8d",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c2310
                    },
                    "e-115": {
                        id: "e-115",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-114"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|517eca70-8997-cf39-b099-e9fe60513b8d",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|517eca70-8997-cf39-b099-e9fe60513b8d",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c2310
                    },
                    "e-116": {
                        id: "e-116",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OVER",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-28",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-117"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|b5f8ee50-2572-c152-795b-f665553e8fc6",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|b5f8ee50-2572-c152-795b-f665553e8fc6",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c264d
                    },
                    "e-117": {
                        id: "e-117",
                        name: "",
                        animationType: "preset",
                        eventTypeId: "MOUSE_OUT",
                        action: {
                            id: "",
                            actionTypeId: "GENERAL_START_ACTION",
                            config: {
                                delay: 0,
                                easing: "",
                                duration: 0,
                                actionListId: "a-29",
                                affectedElements: {},
                                playInReverse: !1,
                                autoStopEventId: "e-116"
                            }
                        },
                        mediaQueries: ["main"],
                        target: {
                            id: "6713971095c4a7cab5d924fd|b5f8ee50-2572-c152-795b-f665553e8fc6",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        },
                        targets: [{
                            id: "6713971095c4a7cab5d924fd|b5f8ee50-2572-c152-795b-f665553e8fc6",
                            appliesTo: "ELEMENT",
                            styleBlockIds: []
                        }],
                        config: {
                            loop: !1,
                            playInReverse: !1,
                            scrollOffsetValue: null,
                            scrollOffsetUnit: null,
                            delay: null,
                            direction: null,
                            effectIn: null
                        },
                        createdOn: 0x1986e9c264d
                    }
                },
                actionLists: {
                    a: {
                        id: "a",
                        title: "3D Interaction",
                        continuousParameterGroups: [{
                            id: "a-p",
                            type: "SCROLL_PROGRESS",
                            parameterLabel: "Scroll",
                            continuousActionGroups: [{
                                keyframe: 0,
                                actionItems: [{
                                    id: "a-n",
                                    actionTypeId: "PLUGIN_LOTTIE",
                                    config: {
                                        delay: 0,
                                        easing: "",
                                        duration: 500,
                                        target: {
                                            useEventTarget: "CHILDREN",
                                            selector: ".interaction_door",
                                            selectorGuids: ["37ab0744-8a24-e46d-9394-6dca362bce90"]
                                        },
                                        value: 1
                                    }
                                }]
                            }, {
                                keyframe: 100,
                                actionItems: [{
                                    id: "a-n-2",
                                    actionTypeId: "PLUGIN_LOTTIE",
                                    config: {
                                        delay: 0,
                                        easing: "",
                                        duration: 500,
                                        target: {
                                            useEventTarget: "CHILDREN",
                                            selector: ".interaction_door",
                                            selectorGuids: ["37ab0744-8a24-e46d-9394-6dca362bce90"]
                                        },
                                        value: 99
                                    }
                                }]
                            }]
                        }],
                        createdOn: 0x192b01ed8f8
                    },
                    "a-2": {
                        id: "a-2",
                        title: "Header [Show]",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-2-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.661, -.005, .345, .995],
                                    duration: 700,
                                    target: {
                                        selector: ".header",
                                        selectorGuids: ["6f115810-6926-f254-6eff-3f1f036e81bd"]
                                    },
                                    yValue: 0,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192bac24d9b
                    },
                    "a-3": {
                        id: "a-3",
                        title: "Header [Hide]",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-3-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.661, -.005, .345, .995],
                                    duration: 700,
                                    target: {
                                        selector: ".header",
                                        selectorGuids: ["6f115810-6926-f254-6eff-3f1f036e81bd"]
                                    },
                                    yValue: -100,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192bac24d9b
                    },
                    "a-4": {
                        id: "a-4",
                        title: "Mobile Menu [Open]",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-4-n-2",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.649, .001, .287, .995],
                                    duration: 700,
                                    target: {
                                        selector: ".mobile_menu",
                                        selectorGuids: ["93eef677-f9ef-bb1f-8a4a-4bcab10a4e26"]
                                    },
                                    xValue: 100,
                                    xUnit: "%",
                                    yUnit: "PX",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-4-n-3",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        selector: ".mobile_menu",
                                        selectorGuids: ["93eef677-f9ef-bb1f-8a4a-4bcab10a4e26"]
                                    },
                                    xValue: .9,
                                    yValue: .9,
                                    locked: !0
                                }
                            }, {
                                id: "a-4-n-6",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".menu_txt.close",
                                        selectorGuids: ["902f7a1e-a1b7-089b-1468-190cbe051e01", "3a095678-7af3-1a2a-aeb3-526c23ad9cf2"]
                                    },
                                    value: "none"
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-4-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.649, .001, .287, .995],
                                    duration: 900,
                                    target: {
                                        selector: ".mobile_menu",
                                        selectorGuids: ["93eef677-f9ef-bb1f-8a4a-4bcab10a4e26"]
                                    },
                                    xValue: 0,
                                    xUnit: "%",
                                    yUnit: "PX",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-4-n-4",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: [.637, .007, .316, .989],
                                    duration: 900,
                                    target: {
                                        selector: ".mobile_menu",
                                        selectorGuids: ["93eef677-f9ef-bb1f-8a4a-4bcab10a4e26"]
                                    },
                                    xValue: 1,
                                    yValue: 1,
                                    locked: !0
                                }
                            }, {
                                id: "a-4-n-8",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".menu_txt.open",
                                        selectorGuids: ["902f7a1e-a1b7-089b-1468-190cbe051e01", "cf73532a-8852-c36b-6a93-ca3d7502970f"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-4-n-7",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".menu_txt.close",
                                        selectorGuids: ["902f7a1e-a1b7-089b-1468-190cbe051e01", "3a095678-7af3-1a2a-aeb3-526c23ad9cf2"]
                                    },
                                    value: "block"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x192c01794e6
                    },
                    "a-5": {
                        id: "a-5",
                        title: "Mobile Menu [Close]",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-5-n-4",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: [.637, .007, .316, .989],
                                    duration: 900,
                                    target: {
                                        selector: ".mobile_menu",
                                        selectorGuids: ["93eef677-f9ef-bb1f-8a4a-4bcab10a4e26"]
                                    },
                                    xValue: .9,
                                    yValue: .9,
                                    locked: !0
                                }
                            }, {
                                id: "a-5-n-3",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.649, .001, .287, .995],
                                    duration: 900,
                                    target: {
                                        selector: ".mobile_menu",
                                        selectorGuids: ["93eef677-f9ef-bb1f-8a4a-4bcab10a4e26"]
                                    },
                                    xValue: 100,
                                    xUnit: "%",
                                    yUnit: "PX",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-5-n-5",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".menu_txt.close",
                                        selectorGuids: ["902f7a1e-a1b7-089b-1468-190cbe051e01", "3a095678-7af3-1a2a-aeb3-526c23ad9cf2"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-5-n-6",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".menu_txt.open",
                                        selectorGuids: ["902f7a1e-a1b7-089b-1468-190cbe051e01", "cf73532a-8852-c36b-6a93-ca3d7502970f"]
                                    },
                                    value: "block"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192c01794e6
                    },
                    "a-6": {
                        id: "a-6",
                        title: "(TAB) Click",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-6-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        selector: ".slider-heading",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739b"]
                                    },
                                    yValue: 34,
                                    xUnit: "PX",
                                    yUnit: "PX",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-6-n-2",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        selector: ".slider-heading",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739b"]
                                    },
                                    value: 0,
                                    unit: ""
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-6-n-3",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 300,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".load-bar",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739d"]
                                    },
                                    widthValue: 0,
                                    widthUnit: "%",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-6-n-4",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "ease",
                                    duration: 6e3,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".load-bar",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739d"]
                                    },
                                    widthValue: 100,
                                    widthUnit: "%",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-6-n-5",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 6e3,
                                    target: {
                                        selector: ".slider-background",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739f"]
                                    },
                                    xValue: 1.1,
                                    yValue: 1.1,
                                    locked: !0
                                }
                            }, {
                                id: "a-6-n-6",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 500,
                                    easing: "easeOut",
                                    duration: 600,
                                    target: {
                                        selector: ".slider-heading",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739b"]
                                    },
                                    value: 1,
                                    unit: ""
                                }
                            }, {
                                id: "a-6-n-7",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 500,
                                    easing: "easeOut",
                                    duration: 600,
                                    target: {
                                        selector: ".slider-heading",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739b"]
                                    },
                                    yValue: 0,
                                    xUnit: "PX",
                                    yUnit: "PX",
                                    zUnit: "PX"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x17065a5a10c
                    },
                    "a-7": {
                        id: "a-7",
                        title: "(TAB) Click [out]",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-7-n",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 300,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".load-bar",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739d"]
                                    },
                                    widthValue: 0,
                                    widthUnit: "%",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-7-n-2",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        selector: ".slider-background",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739f"]
                                    },
                                    xValue: 1,
                                    yValue: 1,
                                    locked: !0
                                }
                            }, {
                                id: "a-7-n-3",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 300,
                                    target: {
                                        selector: ".slider-heading",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739b"]
                                    },
                                    yValue: 35,
                                    xUnit: "PX",
                                    yUnit: "PX",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-7-n-4",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 300,
                                    target: {
                                        selector: ".slider-heading",
                                        selectorGuids: ["38d9bc1d-7369-26c3-bc27-d2847b31739b"]
                                    },
                                    value: 0,
                                    unit: ""
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x17065a5a10c
                    },
                    "a-9": {
                        id: "a-9",
                        title: "Header (Change) 2",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-9-n",
                                actionTypeId: "STYLE_FILTER",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 450,
                                    target: {
                                        selector: ".header",
                                        selectorGuids: ["6f115810-6926-f254-6eff-3f1f036e81bd"]
                                    },
                                    filters: [{
                                        type: "invert",
                                        filterId: "3bae",
                                        value: 0,
                                        unit: "%"
                                    }]
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192c4b1d6bc
                    },
                    "a-8": {
                        id: "a-8",
                        title: "Header (Change)",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-8-n",
                                actionTypeId: "STYLE_FILTER",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 450,
                                    target: {
                                        selector: ".header",
                                        selectorGuids: ["6f115810-6926-f254-6eff-3f1f036e81bd"]
                                    },
                                    filters: [{
                                        type: "invert",
                                        filterId: "3bae",
                                        value: 100,
                                        unit: "%"
                                    }]
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192c4b1d6bc
                    },
                    "a-10": {
                        id: "a-10",
                        title: "Parallax Fullsize-Images",
                        continuousParameterGroups: [{
                            id: "a-10-p",
                            type: "SCROLL_PROGRESS",
                            parameterLabel: "Scroll",
                            continuousActionGroups: [{
                                keyframe: 0,
                                actionItems: [{
                                    id: "a-10-n",
                                    actionTypeId: "TRANSFORM_MOVE",
                                    config: {
                                        delay: 0,
                                        easing: "",
                                        duration: 500,
                                        target: {
                                            useEventTarget: "CHILDREN",
                                            selector: ".fullsize_image",
                                            selectorGuids: ["92ff52dc-c074-4cd6-0f54-409ab18367fa"]
                                        },
                                        yValue: 0,
                                        xUnit: "PX",
                                        yUnit: "%",
                                        zUnit: "PX"
                                    }
                                }]
                            }, {
                                keyframe: 100,
                                actionItems: [{
                                    id: "a-10-n-2",
                                    actionTypeId: "TRANSFORM_MOVE",
                                    config: {
                                        delay: 0,
                                        easing: "",
                                        duration: 500,
                                        target: {
                                            useEventTarget: "CHILDREN",
                                            selector: ".fullsize_image",
                                            selectorGuids: ["92ff52dc-c074-4cd6-0f54-409ab18367fa"]
                                        },
                                        yValue: 8,
                                        xUnit: "PX",
                                        yUnit: "%",
                                        zUnit: "PX"
                                    }
                                }]
                            }]
                        }],
                        createdOn: 0x192ca62f211
                    },
                    "a-11": {
                        id: "a-11",
                        title: "Listen Article (Change Text)",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-11-n-2",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".listen_article.start",
                                        selectorGuids: ["5b4ff5d8-9acb-4853-2548-7b77ea29fe62", "253e9412-dd89-5c59-2716-36b337828676"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-11-n",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".listen_article.stop",
                                        selectorGuids: ["5b4ff5d8-9acb-4853-2548-7b77ea29fe62", "f80bc767-0ba3-5c0d-4b47-ab2c75c1fcab"]
                                    },
                                    value: "block"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192cab77181
                    },
                    "a-12": {
                        id: "a-12",
                        title: "Stop Listening (Change Text)",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-12-n-2",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".listen_article.stop",
                                        selectorGuids: ["5b4ff5d8-9acb-4853-2548-7b77ea29fe62", "f80bc767-0ba3-5c0d-4b47-ab2c75c1fcab"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-12-n",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".listen_article.start",
                                        selectorGuids: ["5b4ff5d8-9acb-4853-2548-7b77ea29fe62", "253e9412-dd89-5c59-2716-36b337828676"]
                                    },
                                    value: "block"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192cab77181
                    },
                    "a-13": {
                        id: "a-13",
                        title: "Parallax Fullsize-Images 2",
                        continuousParameterGroups: [{
                            id: "a-13-p",
                            type: "SCROLL_PROGRESS",
                            parameterLabel: "Scroll",
                            continuousActionGroups: [{
                                keyframe: 0,
                                actionItems: [{
                                    id: "a-13-n",
                                    actionTypeId: "TRANSFORM_MOVE",
                                    config: {
                                        delay: 0,
                                        easing: "",
                                        duration: 500,
                                        target: {
                                            useEventTarget: "CHILDREN",
                                            selector: ".image",
                                            selectorGuids: ["bb748786-bfac-a7ae-e907-13c39be2f05b"]
                                        },
                                        yValue: 0,
                                        xUnit: "PX",
                                        yUnit: "%",
                                        zUnit: "PX"
                                    }
                                }]
                            }, {
                                keyframe: 100,
                                actionItems: [{
                                    id: "a-13-n-2",
                                    actionTypeId: "TRANSFORM_MOVE",
                                    config: {
                                        delay: 0,
                                        easing: "",
                                        duration: 500,
                                        target: {
                                            useEventTarget: "CHILDREN",
                                            selector: ".image",
                                            selectorGuids: ["bb748786-bfac-a7ae-e907-13c39be2f05b"]
                                        },
                                        yValue: 8,
                                        xUnit: "PX",
                                        yUnit: "%",
                                        zUnit: "PX"
                                    }
                                }]
                            }]
                        }],
                        createdOn: 0x192ca62f211
                    },
                    "a-22": {
                        id: "a-22",
                        title: "Calculator (Open) tab",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-22-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: -350,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-22-n-2",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.open",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "8d86cd66-8375-b8fb-0e16-8730220c78cf"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-22-n-3",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 100,
                                    target: {
                                        useEventTarget: !0,
                                        id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e"
                                    },
                                    widthValue: 6,
                                    widthUnit: "em",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-22-n-4",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.close",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "9c593da5-e3ed-c42c-dd35-ca20d22184b4"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-22-n-5",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.696, .007, .304, .995],
                                    duration: 750,
                                    target: {
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: 0,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-22-n-6",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon-hotel",
                                        selectorGuids: ["5afe1767-fe23-f2e7-714f-216f8ac73db0"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-22-n-7",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-6",
                                        selectorGuids: ["93fc67b3-0525-a599-5191-5df986462685"]
                                    },
                                    value: "none"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x192d3fd1424
                    },
                    "a-23": {
                        id: "a-23",
                        title: "Calculator (Close) 2",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-23-n",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-6",
                                        selectorGuids: ["93fc67b3-0525-a599-5191-5df986462685"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-23-n-2",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon-hotel",
                                        selectorGuids: ["5afe1767-fe23-f2e7-714f-216f8ac73db0"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-23-n-3",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 100,
                                    target: {
                                        useEventTarget: !0,
                                        id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e"
                                    },
                                    widthValue: 9,
                                    widthUnit: "em",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-23-n-4",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.close",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "9c593da5-e3ed-c42c-dd35-ca20d22184b4"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-23-n-5",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.open",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "8d86cd66-8375-b8fb-0e16-8730220c78cf"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-23-n-6",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.696, .007, .304, .995],
                                    duration: 750,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: -350,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192d3fd1424
                    },
                    "a-16": {
                        id: "a-16",
                        title: "Cookie Category [Check]",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-16-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "ease",
                                    duration: 250,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".fs-consent_prefs_checkbox-toggle",
                                        selectorGuids: ["661f6370-16b3-ebf8-d527-10519f851827"]
                                    },
                                    xValue: 20,
                                    xUnit: "px",
                                    yUnit: "PX",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-16-n-2",
                                actionTypeId: "STYLE_BACKGROUND_COLOR",
                                config: {
                                    delay: 0,
                                    easing: "ease",
                                    duration: 200,
                                    target: {
                                        useEventTarget: "PARENT",
                                        selector: ".fs-consent_prefs_checkbox-field",
                                        selectorGuids: ["661f6370-16b3-ebf8-d527-10519f851824"]
                                    },
                                    globalSwatchId: "",
                                    rValue: 0,
                                    bValue: 0,
                                    gValue: 0,
                                    aValue: 1
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x17819f57a59
                    },
                    "a-17": {
                        id: "a-17",
                        title: "Cookie Category [Uncheck]",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-17-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "ease",
                                    duration: 250,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".fs-consent_prefs_checkbox-toggle",
                                        selectorGuids: ["661f6370-16b3-ebf8-d527-10519f851827"]
                                    },
                                    xValue: 0,
                                    xUnit: "px",
                                    yUnit: "PX",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-17-n-2",
                                actionTypeId: "STYLE_BACKGROUND_COLOR",
                                config: {
                                    delay: 0,
                                    easing: "ease",
                                    duration: 200,
                                    target: {
                                        useEventTarget: "PARENT",
                                        selector: ".fs-consent_prefs_checkbox-field",
                                        selectorGuids: ["661f6370-16b3-ebf8-d527-10519f851824"]
                                    },
                                    globalSwatchId: "",
                                    rValue: 204,
                                    bValue: 204,
                                    gValue: 204,
                                    aValue: 1
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x17819f57a59
                    },
                    "a-18": {
                        id: "a-18",
                        title: "Checkbox In",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-18-n",
                                actionTypeId: "STYLE_TEXT_COLOR",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".checkbox-text",
                                        selectorGuids: ["f330bc78-42e2-006b-71f4-5aafd834a9f9"]
                                    },
                                    globalSwatchId: "--black",
                                    rValue: 1,
                                    bValue: 1,
                                    gValue: 1,
                                    aValue: 1
                                }
                            }, {
                                id: "a-18-n-2",
                                actionTypeId: "STYLE_BACKGROUND_COLOR",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        useEventTarget: "PARENT",
                                        selector: ".filter_checkbox",
                                        selectorGuids: ["f330bc78-42e2-006b-71f4-5aafd834a9f8"]
                                    },
                                    globalSwatchId: "",
                                    rValue: 0,
                                    bValue: 0,
                                    gValue: 0,
                                    aValue: 0
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-18-n-3",
                                actionTypeId: "STYLE_TEXT_COLOR",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 150,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".checkbox-text",
                                        selectorGuids: ["f330bc78-42e2-006b-71f4-5aafd834a9f9"]
                                    },
                                    globalSwatchId: "--white",
                                    rValue: 241,
                                    bValue: 241,
                                    gValue: 241,
                                    aValue: 1
                                }
                            }, {
                                id: "a-18-n-4",
                                actionTypeId: "STYLE_BACKGROUND_COLOR",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 150,
                                    target: {
                                        useEventTarget: "PARENT",
                                        selector: ".filter_checkbox",
                                        selectorGuids: ["f330bc78-42e2-006b-71f4-5aafd834a9f8"]
                                    },
                                    globalSwatchId: "--black",
                                    rValue: 1,
                                    bValue: 1,
                                    gValue: 1,
                                    aValue: 1
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x1849ca50c9d
                    },
                    "a-19": {
                        id: "a-19",
                        title: "Checkbox Out",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-19-n",
                                actionTypeId: "STYLE_TEXT_COLOR",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 150,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".checkbox-text",
                                        selectorGuids: ["f330bc78-42e2-006b-71f4-5aafd834a9f9"]
                                    },
                                    globalSwatchId: "--black",
                                    rValue: 1,
                                    bValue: 1,
                                    gValue: 1,
                                    aValue: 1
                                }
                            }, {
                                id: "a-19-n-2",
                                actionTypeId: "STYLE_BACKGROUND_COLOR",
                                config: {
                                    delay: 0,
                                    easing: "easeOut",
                                    duration: 150,
                                    target: {
                                        useEventTarget: "PARENT",
                                        selector: ".filter_checkbox",
                                        selectorGuids: ["f330bc78-42e2-006b-71f4-5aafd834a9f8"]
                                    },
                                    globalSwatchId: "",
                                    rValue: 2,
                                    bValue: 2,
                                    gValue: 2,
                                    aValue: 0
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x1849ca71196
                    },
                    "a-20": {
                        id: "a-20",
                        title: "Accordion Open",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-20-n",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {},
                                    value: 0,
                                    unit: ""
                                }
                            }, {
                                id: "a-20-n-2",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".item_content-wrapper",
                                        selectorGuids: ["737d17ae-8458-1b18-5ea5-bf0131dd92fc"]
                                    },
                                    heightValue: 0,
                                    widthUnit: "PX",
                                    heightUnit: "px",
                                    locked: !1
                                }
                            }, {
                                id: "a-20-n-3",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".item_paragraph",
                                        selectorGuids: ["737d17ae-8458-1b18-5ea5-bf0131dd92fe"]
                                    },
                                    value: 0,
                                    unit: ""
                                }
                            }, {
                                id: "a-20-n-4",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".item_paragraph",
                                        selectorGuids: ["737d17ae-8458-1b18-5ea5-bf0131dd92fe"]
                                    },
                                    yValue: 20,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-20-n-11",
                                actionTypeId: "TRANSFORM_ROTATE",
                                config: {
                                    delay: 0,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_wrapper",
                                        selectorGuids: ["9a6030b5-b9b8-ba3b-76c1-8314ac5fac1d"]
                                    },
                                    zValue: 45,
                                    xUnit: "DEG",
                                    yUnit: "DEG",
                                    zUnit: "deg"
                                }
                            }, {
                                id: "a-20-n-12",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".item_content-wrapper",
                                        selectorGuids: ["737d17ae-8458-1b18-5ea5-bf0131dd92fc"]
                                    },
                                    widthUnit: "PX",
                                    heightUnit: "AUTO",
                                    locked: !1
                                }
                            }, {
                                id: "a-20-n-13",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 0,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".item_paragraph",
                                        selectorGuids: ["737d17ae-8458-1b18-5ea5-bf0131dd92fe"]
                                    },
                                    value: 1,
                                    unit: ""
                                }
                            }, {
                                id: "a-20-n-14",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 100,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".item_paragraph",
                                        selectorGuids: ["737d17ae-8458-1b18-5ea5-bf0131dd92fe"]
                                    },
                                    value: 1,
                                    unit: ""
                                }
                            }, {
                                id: "a-20-n-15",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 100,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".item_paragraph",
                                        selectorGuids: ["737d17ae-8458-1b18-5ea5-bf0131dd92fe"]
                                    },
                                    yValue: 0,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x18077d8ddae
                    },
                    "a-21": {
                        id: "a-21",
                        title: "Accordion Close",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-21-n",
                                actionTypeId: "TRANSFORM_ROTATE",
                                config: {
                                    delay: 0,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        boundaryMode: !0,
                                        id: "6764072e7bb693df70be1c34|23620fa4-4e4f-6b1b-f533-209995fee7cf"
                                    },
                                    zValue: 0,
                                    xUnit: "DEG",
                                    yUnit: "DEG",
                                    zUnit: "deg"
                                }
                            }, {
                                id: "a-21-n-2",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        boundaryMode: !0,
                                        id: "6764072e7bb693df70be1c34|4ddbf638-a167-801b-92be-3f5e2a7d2ea2"
                                    },
                                    heightValue: 0,
                                    widthUnit: "PX",
                                    heightUnit: "px",
                                    locked: !1
                                }
                            }, {
                                id: "a-21-n-3",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 100,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        boundaryMode: !0,
                                        id: "6764072e7bb693df70be1c34|4ddbf638-a167-801b-92be-3f5e2a7d2ea4"
                                    },
                                    value: 0,
                                    unit: ""
                                }
                            }, {
                                id: "a-21-n-4",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 100,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        boundaryMode: !0,
                                        id: "6764072e7bb693df70be1c34|4ddbf638-a167-801b-92be-3f5e2a7d2ea4"
                                    },
                                    yValue: 20,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-21-n-7",
                                actionTypeId: "STYLE_OPACITY",
                                config: {
                                    delay: 200,
                                    easing: "outQuart",
                                    duration: 600,
                                    target: {
                                        boundaryMode: !0,
                                        id: "6764072e7bb693df70be1c34|4ddbf638-a167-801b-92be-3f5e2a7d2ea4"
                                    },
                                    value: 0,
                                    unit: ""
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x18077d8ddae
                    },
                    "a-14": {
                        id: "a-14",
                        title: "Calculator (Open)",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-14-n-3",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: -250,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-14-n",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.open",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "8d86cd66-8375-b8fb-0e16-8730220c78cf"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-14-n-7",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 100,
                                    target: {
                                        useEventTarget: !0,
                                        id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e"
                                    },
                                    widthValue: 4,
                                    widthUnit: "em",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-14-n-2",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.close",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "9c593da5-e3ed-c42c-dd35-ca20d22184b4"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-14-n-4",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.696, .007, .304, .995],
                                    duration: 750,
                                    target: {
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: 0,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-14-n-5",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon-hotel",
                                        selectorGuids: ["5afe1767-fe23-f2e7-714f-216f8ac73db0"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-14-n-6",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-6",
                                        selectorGuids: ["93fc67b3-0525-a599-5191-5df986462685"]
                                    },
                                    value: "none"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x192d3fd1424
                    },
                    "a-15": {
                        id: "a-15",
                        title: "Calculator (Close)",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-15-n-6",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-6",
                                        selectorGuids: ["93fc67b3-0525-a599-5191-5df986462685"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-15-n-7",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon-hotel",
                                        selectorGuids: ["5afe1767-fe23-f2e7-714f-216f8ac73db0"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-15-n-8",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 100,
                                    target: {
                                        useEventTarget: !0,
                                        id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e"
                                    },
                                    widthValue: 6,
                                    widthUnit: "em",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-15-n-4",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.close",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "9c593da5-e3ed-c42c-dd35-ca20d22184b4"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-15-n-3",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.open",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "8d86cd66-8375-b8fb-0e16-8730220c78cf"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-15-n-5",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.696, .007, .304, .995],
                                    duration: 750,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: -250,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192d3fd1424
                    },
                    "a-24": {
                        id: "a-24",
                        title: "Calculator (Open) mobile l",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-24-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: -450,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-24-n-3",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 100,
                                    target: {
                                        useEventTarget: !0,
                                        id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e"
                                    },
                                    widthValue: 8,
                                    widthUnit: "em",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-24-n-4",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.close",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "9c593da5-e3ed-c42c-dd35-ca20d22184b4"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-24-n-5",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.696, .007, .304, .995],
                                    duration: 750,
                                    target: {
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: 0,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-24-n-6",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon-hotel",
                                        selectorGuids: ["5afe1767-fe23-f2e7-714f-216f8ac73db0"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-24-n-7",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-6",
                                        selectorGuids: ["93fc67b3-0525-a599-5191-5df986462685"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-24-n-2",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.open",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "8d86cd66-8375-b8fb-0e16-8730220c78cf"]
                                    },
                                    value: "none"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x192d3fd1424
                    },
                    "a-25": {
                        id: "a-25",
                        title: "Calculator (Close) mobile l",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-25-n",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-6",
                                        selectorGuids: ["93fc67b3-0525-a599-5191-5df986462685"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-25-n-2",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon-hotel",
                                        selectorGuids: ["5afe1767-fe23-f2e7-714f-216f8ac73db0"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-25-n-3",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 100,
                                    target: {
                                        useEventTarget: !0,
                                        id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e"
                                    },
                                    widthValue: 14,
                                    widthUnit: "em",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-25-n-4",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.close",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "9c593da5-e3ed-c42c-dd35-ca20d22184b4"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-25-n-5",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.open",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "8d86cd66-8375-b8fb-0e16-8730220c78cf"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-25-n-6",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.696, .007, .304, .995],
                                    duration: 750,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: -450,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192d3fd1424
                    },
                    "a-26": {
                        id: "a-26",
                        title: "Calculator (Open) mobile",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-26-n",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: -650,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-26-n-2",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 100,
                                    target: {
                                        useEventTarget: !0,
                                        id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e"
                                    },
                                    widthValue: 12,
                                    widthUnit: "em",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-26-n-3",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.close",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "9c593da5-e3ed-c42c-dd35-ca20d22184b4"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-26-n-4",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.696, .007, .304, .995],
                                    duration: 750,
                                    target: {
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: 0,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }, {
                                id: "a-26-n-5",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon-hotel",
                                        selectorGuids: ["5afe1767-fe23-f2e7-714f-216f8ac73db0"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-26-n-6",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-6",
                                        selectorGuids: ["93fc67b3-0525-a599-5191-5df986462685"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-26-n-7",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.open",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "8d86cd66-8375-b8fb-0e16-8730220c78cf"]
                                    },
                                    value: "none"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x192d3fd1424
                    },
                    "a-27": {
                        id: "a-27",
                        title: "Calculator (Close) mobile",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-27-n",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-6",
                                        selectorGuids: ["93fc67b3-0525-a599-5191-5df986462685"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-27-n-2",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon-hotel",
                                        selectorGuids: ["5afe1767-fe23-f2e7-714f-216f8ac73db0"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-27-n-3",
                                actionTypeId: "STYLE_SIZE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 100,
                                    target: {
                                        useEventTarget: !0,
                                        id: "9c5eec68-97d0-b2b7-60f4-ade0dbe4960e"
                                    },
                                    widthValue: 20,
                                    widthUnit: "em",
                                    heightUnit: "PX",
                                    locked: !1
                                }
                            }, {
                                id: "a-27-n-4",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.close",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "9c593da5-e3ed-c42c-dd35-ca20d22184b4"]
                                    },
                                    value: "none"
                                }
                            }, {
                                id: "a-27-n-5",
                                actionTypeId: "GENERAL_DISPLAY",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".icon_air.open",
                                        selectorGuids: ["a93f89a3-64eb-cb77-c1ce-b5cbc7e90e70", "8d86cd66-8375-b8fb-0e16-8730220c78cf"]
                                    },
                                    value: "block"
                                }
                            }, {
                                id: "a-27-n-6",
                                actionTypeId: "TRANSFORM_MOVE",
                                config: {
                                    delay: 0,
                                    easing: [.696, .007, .304, .995],
                                    duration: 750,
                                    target: {
                                        useEventTarget: "SIBLINGS",
                                        selector: ".fixed_calculator",
                                        selectorGuids: ["4aa5fbda-ff79-7cc3-2df7-5319d284fd8e"]
                                    },
                                    yValue: -650,
                                    xUnit: "PX",
                                    yUnit: "%",
                                    zUnit: "PX"
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x192d3fd1424
                    },
                    "a-28": {
                        id: "a-28",
                        title: "location-link-in",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-28-n",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 500,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-10",
                                        selectorGuids: ["c3c0a5fe-cc21-049b-c14f-fc574d113174"]
                                    },
                                    xValue: 0,
                                    locked: !1
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-28-n-2",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: "outQuad",
                                    duration: 500,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-10",
                                        selectorGuids: ["c3c0a5fe-cc21-049b-c14f-fc574d113174"]
                                    },
                                    xValue: 1,
                                    locked: !1
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !0,
                        createdOn: 0x1986e95754b
                    },
                    "a-29": {
                        id: "a-29",
                        title: "location-link-out",
                        actionItemGroups: [{
                            actionItems: [{
                                id: "a-29-n",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-10",
                                        selectorGuids: ["c3c0a5fe-cc21-049b-c14f-fc574d113174"]
                                    },
                                    xValue: 1,
                                    locked: !1
                                }
                            }]
                        }, {
                            actionItems: [{
                                id: "a-29-n-2",
                                actionTypeId: "TRANSFORM_SCALE",
                                config: {
                                    delay: 0,
                                    easing: "outQuad",
                                    duration: 500,
                                    target: {
                                        useEventTarget: "CHILDREN",
                                        selector: ".div-block-10",
                                        selectorGuids: ["c3c0a5fe-cc21-049b-c14f-fc574d113174"]
                                    },
                                    xValue: 0,
                                    locked: !1
                                }
                            }]
                        }],
                        useFirstGroupAsInitialState: !1,
                        createdOn: 0x1986e95754b
                    }
                },
                site: {
                    mediaQueries: [{
                        key: "main",
                        min: 992,
                        max: 1e4
                    }, {
                        key: "medium",
                        min: 768,
                        max: 991
                    }, {
                        key: "small",
                        min: 480,
                        max: 767
                    }, {
                        key: "tiny",
                        min: 0,
                        max: 479
                    }]
                }
            })
        }
    }
]);