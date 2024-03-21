import { StyleSheet } from 'react-native';
import { colors_ } from './ColorStyle';

const style_ = StyleSheet.create({
    modalBackground: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
    viewParent: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', padding: 10 },
    viewParentModal: { backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', width: '100%', height: '100%', padding: 10 },
    viewContainer: { width: '100%', height: '100%', justifyContent: 'flex-start', alignItems: 'center' },
    viewContainerModal: { backgroundColor: colors_.color_white, alignContent: 'center', alignItems: 'center', width: '100%', height: '100%' },
    activityIndicatorWrapper: { width: '90%', height: 250, backgroundColor: colors_.color_white, paddingTop: 5, borderRadius: 5, display: 'flex', justifyContent: 'space-evenly', alignItems: 'center', },
    containerTop: {  alignItems: 'flex-end', justifyContent: 'flex-end', width: '100%', height: 60},
    containerBody: { alignItems: 'center', justifyContent: 'center', flex: 1, padding: 10 },
    containerFlat:{ alignItems: 'center', justifyContent: 'center', flex: 1 }
})

export { style_ } 