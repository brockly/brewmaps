import React, { useCallback, useMemo, forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import { useTheme } from '../theme/useTheme';
import { SettingsScreen } from '../screens/SettingsScreen';
import { borderRadius } from '../theme';

export interface SettingsSheetRef {
  present: () => void;
  dismiss: () => void;
}

export const SettingsSheet = forwardRef<SettingsSheetRef, {}>((props, ref) => {
  const { colors, isDark } = useTheme();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  // Variables
  const snapPoints = useMemo(() => ['45%', '90%'], []);

  // Expose methods to parent
  useImperativeHandle(ref, () => ({
    present: () => {
      console.log('SettingsSheet present called');
      bottomSheetModalRef.current?.present();
    },
    dismiss: () => {
      bottomSheetModalRef.current?.dismiss();
    },
  }));

  // Callbacks
  const handleSheetChanges = useCallback((index: number) => {
    // Handle changes if needed
  }, []);

  const handleClose = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  // Backdrop component
  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      snapPoints={snapPoints}
      onChange={handleSheetChanges}
      backdropComponent={renderBackdrop}
      backgroundStyle={{
        backgroundColor: colors.surface,
        borderRadius: borderRadius.card,
      }}
      handleIndicatorStyle={{
        backgroundColor: colors.separator,
        width: 40,
      }}
    >
      <View style={styles.contentContainer}>
        <SettingsScreen onClose={handleClose} />
      </View>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
  },
});
